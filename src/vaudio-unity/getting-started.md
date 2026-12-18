<script setup>
import { VPButton } from 'vitepress/theme'
</script>

# Getting Started

Here's how to start your VAudio journey!

<Steps>
<Step title="Download the Components">

The first thing you'll want to do is download the Vercidium Audio SDK. Click the button below to take you to the VA pricing page. It's free for non-commercial use!

<VPButton size="medium" theme="brand" text="Download SDK" href="https://vercidium.com/pricing" />

Next, you'll want to download the VA for Unity plugin. It supports any Unity version from 2021.3 LTS to 7000.0+! Click the button below to download the latest version.

<VPButton size="medium" theme="brand" text="Download VA for Unity" href="https://github.com/CodedImmersions/VAudio-Unity/releases/latest" />

</Step>
<Step title="Importing, Part 1: Import">

::: tabs key:plugin_management_system
== GUI
Now, take the `.unitypackage` you just downloaded and drag + drop it into your project's Asset Browser, and wait for it to import.

Once it does, you'll be greeted with a window called the Plugin Manager. This window will ensure you set up the SDK correctly.

<!-- TODO: add Plugin Manager image -->

> [!TIP]
> If the window doesn't show up, open it via `Window > Vercidium Audio > Plugin Manager`. If that isn't a thing, you likely have a compiler error.
In that case, please report it [here](https://github.com/CodedImmersions/VAudio-Unity/issues).

== CLI

Now, open the Unity CLI. Here we will import the Unity package you just downloaded.

Enter the command: `unity assets import <VA-for-Unity-x.x.x.unitypackage>`, but replace the `<>` with the actual path to the package.
:::

</Step>
<Step title="Importing, Part 2: Configuration">

::: tabs key:plugin_management_system
== GUI

Now that the window is showing, let's go step-by-step through this window.
We start in the welcome tab, where the configuration happens.

<!-- TODO: add welcome tab image -->

First, select the game dimensions type. 3D and 2D are the only options here.

> [!IMPORTANT]
> Only 3D is supported at this time. 2D support will come at a later date.

---

Next, choose your VA Scripting Backend. For Unity 2021.3-6000.7, the C SDK is your only option.
But, if you're on 7000.0+, you can choose between the C and C# SDKs. For those versions, the C# SDK is _highly_ recommended.

---

After that, choose your active audio middleware. VA for Unity has support for the following middleware:
- Unity (Default)
- FMOD Studio (2.03-2.04)
- Wwise (2024.1-2026.1)

> [!IMPORTANT]
> Only the Unity audio middleware backend is supported at this time.

---

Finally, if you selected the C SDK, you must select the platforms you're deploying to. Yes, this includes the Unity Editor.
The supported platforms of the C SDK are:
- Windows (x86, x64, ARM64)
- macOS (Universal)
- Linux (x64, ARM64)
- Android (x86, x64, ARM64, ARM32) 

> [!NOTE]
> Emscripten is not supported, as Unity requires its own fork of Emscripten to be used while building the binary.
> [Learn more](https://docs.unity.com/engine/6000.7/manual/platform-specific/webgl/develop/native-plugins-with-emscripten)

== CLI

Open the Unity CLI, and enter the following commands:
`[TODO]`
:::

</Step>
<Step title="Importing, Part 2: Binary Importing">

Now that the configuration is done, we must now import the SDK binaries that power the whole system.

::: tabs key:plugin_management_system
== GUI

Go to the Plugins Tab in the Plugin Manager window.

<!-- TODO: add plugins tab image -->

Here, you'll import the VA SDK binaries.

> [!IMPORTANT]
> As of 1.0.0-beta.1 (2026/12/05), VA for Unity supports VA 1.11.0 to 1.11.3.

Take the VA SDK zip file you downloaded, and either drag and drop it into the box, or hit Browse in the drop box.

== CLI

TODO

:::

</Step>
</Steps>