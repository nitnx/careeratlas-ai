import './ui/styles.css'
import { mountCareerAtlasApp } from './ui/app'

const root = document.querySelector<HTMLElement>('#app')
if (root) {
  mountCareerAtlasApp(root)
}
