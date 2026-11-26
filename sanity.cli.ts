import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'hel8ytiv',
    dataset: 'production'
  },
  deployment: {
    autoUpdates: true,
  },
})
