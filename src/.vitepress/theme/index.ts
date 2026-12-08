import DefaultTheme from 'vitepress/theme'
import './custom.css'

import Steps from './components/Steps.vue'
import Step from './components/Step.vue'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'

export default {
    extends: DefaultTheme,
    enhanceApp({ app }) {
        app.component('Steps', Steps)
        app.component('Step', Step)
	enhanceAppWithTabs(app)
    }
}