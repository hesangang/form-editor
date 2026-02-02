# 清理环境
rm -rf node_modules
rm -rf package-lock.json
npm cache clean --force

# 安装依赖
npm install --lega cy-peer-deps

npm install --save-exact react@18.2.0 react-dom@18.2.0

npm install @formily/core @formily/react @formily/shared @formily/antd @formily/reactive @designable/core @designable/react @designable/react-settings-form @designable/formily-antd antd@4

# 本地启动
npm run dev

# 前端构建
npm run build