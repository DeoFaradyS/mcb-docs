import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import DrawioViewer from './DrawioViewer.vue'
import Status from './Status.vue'
import Eyebrow from './Eyebrow.vue'
import Icon from './Icon.vue'
import FeatureMeta from './FeatureMeta.vue'
import StateCard from './StateCard.vue'
import StateGrid from './StateGrid.vue'
import Screen from './Screen.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(Eyebrow)
    })
  },
  enhanceApp({ app }) {
    app.component('DrawioViewer', DrawioViewer)
    app.component('Status', Status)
    app.component('Icon', Icon)
    app.component('FeatureMeta', FeatureMeta)
    app.component('StateCard', StateCard)
    app.component('StateGrid', StateGrid)
    app.component('Screen', Screen)
  }
}
