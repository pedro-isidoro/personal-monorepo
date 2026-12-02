// Barra instalações feitas com npm (ou outro gerenciador): este projeto usa Yarn 4.
const agent = process.env.npm_config_user_agent || ''

if (!agent.startsWith('yarn/')) {
  console.error('\nEste projeto usa Yarn, não npm. Instale as dependências com: yarn\n')
  process.exit(1)
}
