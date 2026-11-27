import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'hel8ytiv',
    dataset: 'production'
  },
  deployment: {
    appId: 'l42c0fwtn3osd4yhjgid0w3p',
    autoUpdates: true,
  },
})
