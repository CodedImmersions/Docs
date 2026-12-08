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
<Step title="Importing, Part 1">

::: tabs key:plugin_management_system
== GUI
Now, take the `.unitypackage` you just downloaded and drag + drop it into your project's Asset Browser, and wait for it to import.

Once it does, you'll be greeted with a window called the Plugin Manager. This window will ensure you set up the SDK correctly.

<!-- TODO: add Plugin Manager image -->

== CLI

Now, open the Unity CLI. Here we will import the Unity package you just downloaded.

Enter the command: `unity assets import <VA-for-Unity-x.x.x.unitypackage>`, but replace the `<>` with the actual path to the package.
:::

</Step>
<Step title="Importing, Part 2">

::: tabs key:plugin_management_system
== GUI

Now that the window is showing, let's go step-by-step through this window.

We start in the welcome tab

== CLI

Open the Unity CLI, and enter the following commands:
`[TODO]`
:::

</Step>
</Steps>