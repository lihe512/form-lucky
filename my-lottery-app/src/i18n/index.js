import { createI18n } from "vue-i18n";

const messages = {
  en: {
    form: {
      title: "Customer Survey",
      name: "Name",
      submit: "Submit & Draw",
      namePlaceholder: "Please enter your name",
    },
  },
  zh: {
    form: {
      title: "客户信息登记",
      name: "姓名",
      submit: "提交并抽奖",
      namePlaceholder: "请输入您的姓名",
    },
  },
};

export const i18n = createI18n({
  legacy: false,
  locale: navigator.language.toLocaleLowerCase().includes("zh") ? "zh" : "en", // 自动识别
  messages,
});
