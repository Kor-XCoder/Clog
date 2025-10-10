import { defineNuxtPlugin } from '#app'
import { MdPreview, config, en_US } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'

const defaultCopyText = en_US.copyCode ?? {
  text: 'Copy',
  successTips: 'Copied!',
  failTips: 'Copy failed',
}

const koreanLanguagePack = {
  ...en_US,
  copyCode: {
    ...defaultCopyText,
    text: '복사',
    successTips: '복사 완료!',
    failTips: '복사 실패',
  },
}

config({
  editorConfig: {
    languageUserDefined: {
      'ko-KR': koreanLanguagePack,
    },
  },
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('MdPreview', MdPreview)
})
