export type KitGroup = "ANDROID" | "LINUX" | "WINDOWS" | "MACOS" | "REPO";
export type KitKind = "workflow" | "manifest" | "build" | "code";

export type KitMeta = {
  name: string;
  slug: string;
  appId: string;
  version: string;
  versionCode: string;
  description: string;
  maintainer: string;
  email: string;
  repo: string;
  license: string;
  minSdk: string;
};

export type KitFile = {
  id: string;
  path: string;
  group: KitGroup;
  kind: KitKind;
  title: string;
  body: string;
};

export const KIT_DEFAULTS: KitMeta = {
  name: "Meow App",
  slug: "meow-app",
  appId: "app.meow.generador",
  version: "1.0.0",
  versionCode: "1",
  description: "Aplicación lista para compilar en GitHub Actions.",
  maintainer: "Meow Lab",
  email: "dev@example.com",
  repo: "usuario/meow-app",
  license: "MIT",
  minSdk: "24",
};

const AMP = "&";

function xml(value: string): string {
  return value
    .replaceAll(AMP, AMP + "amp;")
    .replaceAll("<", AMP + "lt;")
    .replaceAll(">", AMP + "gt;")
    .replaceAll('"', AMP + "quot;");
}

function cleanSlug(value: string): string {
  const slug = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "meow-app";
}

function cleanId(value: string): string {
  const parts = value
    .split(".")
    .map((part) => part.replace(/[^A-Za-z0-9_]/g, ""))
    .filter(Boolean)
    .map((part) => (/^[0-9]/.test(part) ? `a${part}` : part));
  return parts.length ? parts.join(".") : "app.meow.generador";
}

function cleanVersion(value: string): string {
  const parts = value
    .split(".")
    .map((part) => part.replace(/[^0-9]/g, ""))
    .filter(Boolean)
    .slice(0, 3);
  while (parts.length < 3) parts.push("0");
  return parts.join(".");
}

function cleanInt(value: string, fallback: string): string {
  const digits = value.replace(/[^0-9]/g, "");
  return digits || fallback;
}

function repoPath(value: string): string {
  return value
    .replace(/^https?:\/\/github\.com\//, "")
    .replace(/\.git$/, "")
    .replace(/[^A-Za-z0-9._/-]/g, "")
    .replace(/^\/+|\/+$/g, "") || "usuario/meow-app";
}

export function normalizeMeta(meta: KitMeta): KitMeta {
  return {
    name: meta.name.replaceAll("\n", " ").trim().slice(0, 60) || KIT_DEFAULTS.name,
    slug: cleanSlug(meta.slug || meta.name),
    appId: cleanId(meta.appId),
    version: cleanVersion(meta.version),
    versionCode: cleanInt(meta.versionCode, "1"),
    description: meta.description.replaceAll("\n", " ").trim().slice(0, 180) || KIT_DEFAULTS.description,
    maintainer: meta.maintainer.replaceAll("\n", " ").trim().slice(0, 60) || KIT_DEFAULTS.maintainer,
    email: meta.email.replace(/[^A-Za-z0-9._%+\-@]/g, "").slice(0, 80) || KIT_DEFAULTS.email,
    repo: repoPath(meta.repo),
    license: meta.license.replace(/[^A-Za-z0-9 .+_-]/g, "").trim().slice(0, 24) || "MIT",
    minSdk: cleanInt(meta.minSdk, "24"),
  };
}

export function buildKit(raw: KitMeta): KitFile[] {
  const m = normalizeMeta(raw);
  const pkgPath = m.appId.replaceAll(".", "/");
  const url = `https://github.com/${m.repo}`;
  const debVersion = `${m.version}-1`;
  const desktop = `${m.slug}.desktop`;

  const androidYml = `name: Android APK

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  apk:
    name: Compilar APK
    runs-on: ubuntu-latest
    steps:
      - name: Código
        uses: actions/checkout@v4

      - name: Java 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "17"

      - name: Android SDK
        uses: android-actions/setup-android@v3

      - name: Plataforma y build-tools
        run: |
          sdkmanager --install "platforms;android-35" "build-tools;35.0.0"

      - name: Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: "8.11.1"

      - name: assembleRelease
        working-directory: android
        run: gradle assembleRelease --no-daemon

      - name: Subir APK
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-apk
          path: android/app/build/outputs/apk/release/*.apk
          if-no-files-found: error
`;

  const linuxYml = `name: Linux

# Debian y Ubuntu comparten el .deb.
# Fedora (y openSUSE) reciben el .rpm.
# Arch Linux se construye dentro de un contenedor oficial.

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  debian:
    name: Debian / Ubuntu
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${m.slug} packaging/linux/main.c
      - name: Empaquetar .deb
        run: |
          rm -rf debroot
          mkdir -p debroot/DEBIAN debroot/usr/bin debroot/usr/share/applications
          install -m 755 ${m.slug} "debroot/usr/bin/${m.slug}"
          install -m 644 "packaging/linux/${desktop}" "debroot/usr/share/applications/${desktop}"
          install -m 644 packaging/debian/control debroot/DEBIAN/control
          dpkg-deb --root-owner-group --build debroot "${m.slug}_${debVersion}_amd64.deb"
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-deb
          path: ${m.slug}_${debVersion}_amd64.deb

  fedora:
    name: Fedora
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Compilar
        run: gcc -O2 -o ${m.slug} packaging/linux/main.c
      - name: Herramientas RPM
        run: |
          sudo apt-get update
          sudo apt-get install -y rpm
      - name: Empaquetar .rpm
        run: |
          mkdir -p rpmbuild/{BUILD,BUILDROOT,RPMS,SOURCES,SPECS,SRPMS}
          rpmbuild -bb packaging/fedora/${m.slug}.spec \\
            --define "_topdir $PWD/rpmbuild" \\
            --define "binary $PWD/${m.slug}" \\
            --define "desktop $PWD/packaging/linux/${desktop}"
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-rpm
          path: rpmbuild/RPMS/**/*.rpm

  arch:
    name: Arch Linux
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: makepkg en Arch
        run: |
          docker run --rm -v "$PWD":/src -w /src archlinux:base-devel bash -lc '
            pacman-key --init
            pacman-key --populate archlinux
            pacman -Syu --noconfirm
            pacman -S --noconfirm base-devel sudo
            useradd -m builder
            echo "builder ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers
            cp packaging/linux/main.c packaging/arch/main.c
            cp packaging/linux/${desktop} packaging/arch/${desktop}
            chown -R builder packaging/arch
            su builder -c "cd packaging/arch && makepkg -sf --noconfirm"
          '
      - uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-arch
          path: packaging/arch/*.pkg.tar.*
`;

  const windowsYml = `name: Windows

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  windows:
    name: Compilar exe
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4

      - name: .NET 8
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: "8.0.x"

      - name: Publicar
        run: dotnet publish packaging/windows/${pascal(m.slug)}.csproj -c Release -o dist/windows

      - name: Subir exe
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-windows
          path: dist/windows/**
`;

  const macosYml = `name: macOS

on:
  push:
    branches: [main, master]
    tags: ["v*"]
  pull_request:
  workflow_dispatch:

jobs:
  macos:
    name: Compilar .app
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4

      - name: Compilar
        run: clang -O2 -o ${m.slug} packaging/linux/main.c

      - name: Armar bundle
        run: |
          APP="${m.name}.app"
          mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
          cp ${m.slug} "$APP/Contents/MacOS/${m.slug}"
          chmod +x "$APP/Contents/MacOS/${m.slug}"
          cp packaging/macos/Info.plist "$APP/Contents/Info.plist"
          ditto -c -k --keepParent "$APP" "${m.slug}-macos.zip"

      - name: Subir .app
        uses: actions/upload-artifact@v4
        with:
          name: ${m.slug}-macos
          path: ${m.slug}-macos.zip
`;

  const manifestJson = `{
  "name": ${JSON.stringify(m.name)},
  "short_name": ${JSON.stringify(m.name.slice(0, 12))},
  "id": "/",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#0a120b",
  "theme_color": "#00ff66",
  "lang": "es",
  "description": ${JSON.stringify(m.description)}
}
`;

  const androidManifest = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application
        android:allowBackup="true"
        android:icon="@android:drawable/sym_def_app_icon"
        android:label="${xml(m.name)}"
        android:supportsRtl="true"
        android:theme="@android:style/Theme.DeviceDefault">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`;

  const gradleSettings = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = ${JSON.stringify(m.slug)}
include(":app")
`;

  const gradleRoot = `plugins {
    id("com.android.application") version "8.7.3" apply false
    id("org.jetbrains.kotlin.android") version "2.0.21" apply false
}
`;

  const gradleApp = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "${m.appId}"
    compileSdk = 35

    defaultConfig {
        applicationId = "${m.appId}"
        minSdk = ${m.minSdk}
        targetSdk = 35
        versionCode = ${m.versionCode}
        versionName = "${m.version}"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}
`;

  const gradleProps = `org.gradle.jvmargs=-Xmx2g -Dfile.encoding=UTF-8
android.useAndroidX=true
android.nonTransitiveRClass=true
`;

  const activity = `package ${m.appId}

import android.app.Activity
import android.os.Bundle
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(TextView(this).apply {
            text = ${JSON.stringify(m.name)}
            textSize = 22f
            setPadding(48, 48, 48, 48)
        })
    }
}
`;

  const mainC = `#include <stdio.h>

int main(void) {
    puts(${JSON.stringify(m.name)});
    return 0;
}
`;

  const desktopFile = `[Desktop Entry]
Type=Application
Name=${m.name}
Comment=${m.description}
Exec=${m.slug}
Terminal=false
Categories=Utility;
`;

  const control = `Package: ${m.slug}
Version: ${debVersion}
Section: utils
Priority: optional
Architecture: amd64
Maintainer: ${m.maintainer} <${m.email}>
Description: ${m.name}
 ${m.description}
`;

  const spec = `Name: ${m.slug}
Version: ${m.version}
Release: 1
Summary: ${m.description}
License: ${m.license}
URL: ${url}
BuildArch: x86_64

%description
${m.description}

%prep

%build

%install
rm -rf %{buildroot}
install -D -m 755 %{binary} %{buildroot}%{_bindir}/${m.slug}
install -D -m 644 %{desktop} %{buildroot}%{_datadir}/applications/${desktop}

%files
%{_bindir}/${m.slug}
%{_datadir}/applications/${desktop}
`;

  const pkgbuild = `pkgname=${m.slug}
pkgver=${m.version}
pkgrel=1
pkgdesc=${JSON.stringify(m.description)}
arch=('x86_64')
url=${JSON.stringify(url)}
license=('${m.license}')
source=('main.c' '${desktop}')
sha256sums=('SKIP' 'SKIP')

build() {
  gcc -O2 -o "$pkgname" main.c
}

package() {
  install -Dm755 "$pkgname" "$pkgdir/usr/bin/$pkgname"
  install -Dm644 "${desktop}" "$pkgdir/usr/share/applications/${desktop}"
}
`;

  const appManifest = `<?xml version="1.0" encoding="utf-8"?>
<assembly manifestVersion="1.0" xmlns="urn:schemas-microsoft-com:asm.v1">
  <assemblyIdentity version="${m.version}.0" name="${xml(m.slug)}" />
  <description>${xml(m.description)}</description>
  <compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1">
    <application>
      <supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}" />
    </application>
  </compatibility>
  <application xmlns="urn:schemas-microsoft-com:asm.v3">
    <windowsSettings>
      <longPathAware xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">true</longPathAware>
    </windowsSettings>
  </application>
</assembly>
`;

  const csprojName = pascal(m.slug);
  const csproj = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <AssemblyName>${xml(m.slug)}</AssemblyName>
    <Version>${xml(m.version)}</Version>
    <Product>${xml(m.name)}</Product>
    <Company>${xml(m.maintainer)}</Company>
    <Description>${xml(m.description)}</Description>
    <ApplicationManifest>app.manifest</ApplicationManifest>
  </PropertyGroup>
</Project>
`;

  const program = `Console.WriteLine(${JSON.stringify(m.name)});
`;

  const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>${xml(m.name)}</string>
  <key>CFBundleDisplayName</key>
  <string>${xml(m.name)}</string>
  <key>CFBundleIdentifier</key>
  <string>${xml(m.appId)}</string>
  <key>CFBundleExecutable</key>
  <string>${xml(m.slug)}</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>${xml(m.version)}</string>
  <key>CFBundleVersion</key>
  <string>${xml(m.versionCode)}</string>
  <key>LSMinimumSystemVersion</key>
  <string>11.0</string>
</dict>
</plist>
`;

  return [
    file("android-yml", ".github/workflows/android-apk.yml", "ANDROID", "workflow", "Workflow APK", androidYml),
    file("android-manifest", "android/app/src/main/AndroidManifest.xml", "ANDROID", "manifest", "AndroidManifest", androidManifest),
    file("gradle-settings", "android/settings.gradle.kts", "ANDROID", "build", "settings.gradle.kts", gradleSettings),
    file("gradle-root", "android/build.gradle.kts", "ANDROID", "build", "build.gradle.kts raíz", gradleRoot),
    file("gradle-app", "android/app/build.gradle.kts", "ANDROID", "build", "build.gradle.kts app", gradleApp),
    file("gradle-props", "android/gradle.properties", "ANDROID", "build", "gradle.properties", gradleProps),
    file("activity", `android/app/src/main/kotlin/${pkgPath}/MainActivity.kt`, "ANDROID", "code", "MainActivity.kt", activity),
    file("linux-yml", ".github/workflows/linux.yml", "LINUX", "workflow", "Workflow Linux", linuxYml),
    file("main-c", "packaging/linux/main.c", "LINUX", "code", "main.c", mainC),
    file("desktop", `packaging/linux/${desktop}`, "LINUX", "manifest", "Archivo .desktop", desktopFile),
    file("control", "packaging/debian/control", "LINUX", "build", "Debian / Ubuntu control", control),
    file("spec", `packaging/fedora/${m.slug}.spec`, "LINUX", "build", "Fedora .spec", spec),
    file("pkgbuild", "packaging/arch/PKGBUILD", "LINUX", "build", "Arch PKGBUILD", pkgbuild),
    file("windows-yml", ".github/workflows/windows.yml", "WINDOWS", "workflow", "Workflow Windows", windowsYml),
    file("win-manifest", "packaging/windows/app.manifest", "WINDOWS", "manifest", "app.manifest", appManifest),
    file("csproj", `packaging/windows/${csprojName}.csproj`, "WINDOWS", "build", "Proyecto .NET", csproj),
    file("program", "packaging/windows/Program.cs", "WINDOWS", "code", "Program.cs", program),
    file("macos-yml", ".github/workflows/macos.yml", "MACOS", "workflow", "Workflow macOS", macosYml),
    file("info-plist", "packaging/macos/Info.plist", "MACOS", "manifest", "Info.plist", infoPlist),
    file("web-manifest", "manifest.json", "REPO", "manifest", "manifest.json", manifestJson),
  ];
}

function pascal(slug: string): string {
  const name = slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return /^[0-9]/.test(name) ? `App${name}` : name || "MeowApp";
}

function file(
  id: string,
  path: string,
  group: KitGroup,
  kind: KitKind,
  title: string,
  body: string,
): KitFile {
  return { id, path, group, kind, title, body: body.endsWith("\n") ? body : `${body}\n` };
}
