// ---------------- Dados: 50 TI geral + 50 Programação (100 perguntas) ----------------
const techGeneral = [
  { question: "O que significa a sigla 'CPU'?", answers: [{ text: "Unidade Central de Processamento", correct: true }, { text: "Memória de Acesso Aleatório", correct: false }, { text: "Placa de Vídeo", correct: false }, { text: "Fonte de Alimentação", correct: false }] },
  { question: "O que é 'RAM' em um computador?", answers: [{ text: "Memória volátil usada para acesso rápido", correct: true }, { text: "Armazenamento permanente", correct: false }, { text: "Processador gráfico", correct: false }, { text: "Placa-mãe", correct: false }] },
  { question: "Qual dispositivo converte sinais digitais em sinais analógicos para uma linha telefônica?", answers: [{ text: "Modem", correct: true }, { text: "Router", correct: false }, { text: "Switch", correct: false }, { text: "Hub", correct: false }] },
  { question: "O que significa 'LAN'?", answers: [{ text: "Local Area Network (Rede Local)", correct: true }, { text: "Large Area Network", correct: false }, { text: "Light Area Network", correct: false }, { text: "Logical Area Network", correct: false }] },
  { question: "Qual protocolo é usado para navegação na web?", answers: [{ text: "HTTP/HTTPS", correct: true }, { text: "FTP", correct: false }, { text: "SMTP", correct: false }, { text: "SSH", correct: false }] },
  { question: "O que é um SSD?", answers: [{ text: "Dispositivo de armazenamento em estado sólido", correct: true }, { text: "Um tipo de memória RAM", correct: false }, { text: "Placa de som", correct: false }, { text: "Processador secundário", correct: false }] },
  { question: "Qual componente armazena permanentemente o sistema operacional?", answers: [{ text: "Disco rígido / SSD", correct: true }, { text: "RAM", correct: false }, { text: "CPU", correct: false }, { text: "GPU", correct: false }] },
  { question: "O que faz um roteador (router)?", answers: [{ text: "Encaminha pacotes entre redes", correct: true }, { text: "Armazena arquivos", correct: false }, { text: "Faz backup automático", correct: false }, { text: "Monitora uso da CPU", correct: false }] },
  { question: "O que é um firewall?", answers: [{ text: "Sistema que controla o tráfego de rede e protege contra acesso não autorizado", correct: true }, { text: "Tipo de malware", correct: false }, { text: "Um tipo de roteador", correct: false }, { text: "Hardware de armazenamento", correct: false }] },
  { question: "O que significa 'DNS'?", answers: [{ text: "Domain Name System (Sistema de Nomes de Domínio)", correct: true }, { text: "Digital Network Service", correct: false }, { text: "Data Name Server", correct: false }, { text: "Direct Name Service", correct: false }] },
  { question: "O que é virtualização?", answers: [{ text: "Criar instâncias virtuais de hardware/software em um host", correct: true }, { text: "Desbloquear recursos de hardware", correct: false }, { text: "Desfragmentar disco", correct: false }, { text: "Criptografar arquivos", correct: false }] },
  { question: "Qual é a função de um switch em redes?", answers: [{ text: "Conectar dispositivos numa mesma rede com comutação de pacotes", correct: true }, { text: "Roteamento entre redes", correct: false }, { text: "Fornecer IPs via DHCP", correct: false }, { text: "Criptografar tráfego", correct: false }] },
  { question: "O que significa 'BIOS' ou 'UEFI'?", answers: [{ text: "Firmware de inicialização do sistema", correct: true }, { text: "Sistema de arquivos", correct: false }, { text: "Driver de vídeo", correct: false }, { text: "Aplicação de usuário", correct: false }] },
  { question: "O que faz o protocolo DHCP?", answers: [{ text: "Atribui endereços IP automaticamente", correct: true }, { text: "Trata transferência de arquivos", correct: false }, { text: "Criptografa conexões", correct: false }, { text: "Gerencia conexões VPN", correct: false }] },
  { question: "Qual porta padrão usa HTTPS?", answers: [{ text: "443", correct: true }, { text: "80", correct: false }, { text: "21", correct: false }, { text: "25", correct: false }] },
  { question: "O que significa 'LAN to WAN' em redes domésticas?", answers: [{ text: "Conexão da rede local (LAN) para a rede externa (WAN/Internet)", correct: true }, { text: "Ligação entre dois computadores", correct: false }, { text: "Backup local para nuvem", correct: false }, { text: "Conectar impressoras", correct: false }] },
  { question: "O que é 'backup incremental'?", answers: [{ text: "Copia apenas os dados alterados desde o último backup", correct: true }, { text: "Copia todos os dados sempre", correct: false }, { text: "Apaga backups antigos", correct: false }, { text: "Sincroniza pastas automaticamente", correct: false }] },
  { question: "O que é RAID em armazenamento?", answers: [{ text: "Técnicas para combinar múltiplos discos para performance/segurança", correct: true }, { text: "Tipo de SSD", correct: false }, { text: "Um protocolo de rede", correct: false }, { text: "Software antivírus", correct: false }] },
  { question: "Qual é o principal objetivo da criptografia?", answers: [{ text: "Proteger confidencialidade e integridade dos dados", correct: true }, { text: "Aumentar a velocidade do disco", correct: false }, { text: "Fornecer energia ao hardware", correct: false }, { text: "Gerenciar permissões de arquivo", correct: false }] },
  { question: "O que significa 'VPN'?", answers: [{ text: "Virtual Private Network (rede privada virtual)", correct: true }, { text: "Virtual Public Network", correct: false }, { text: "Verified Private Network", correct: false }, { text: "Video Private Network", correct: false }] },
  { question: "O que descreve melhor 'latência' em redes?", answers: [{ text: "O tempo que um pacote demora para ir do origem ao destino", correct: true }, { text: "A largura de banda disponível", correct: false }, { text: "A taxa de perda de pacotes", correct: false }, { text: "O número de dispositivos conectados", correct: false }] },
  { question: "O que é um 'endereço IP'?", answers: [{ text: "Identificador numérico de um dispositivo na rede", correct: true }, { text: "Senha de acesso à rede", correct: false }, { text: "Nome do roteador", correct: false }, { text: "Tipo de cabo de rede", correct: false }] },
  { question: "Qual o formato mais comum de endereçamento IP atualmente?", answers: [{ text: "IPv4 é mais comum, IPv6 é em adoção", correct: true }, { text: "IPv6 é mais comum", correct: false }, { text: "IPX/SPX é usado atualmente", correct: false }, { text: "MAC address é o mesmo que IP", correct: false }] },
  { question: "O que é 'open source'?", answers: [{ text: "Software cujo código-fonte é aberto e reutilizável", correct: true }, { text: "Software pago apenas", correct: false }, { text: "Hardware proprietário", correct: false }, { text: "Serviço sem documentação", correct: false }] },
  { question: "Qual é a função de um 'proxy'?", answers: [{ text: "Atuar como intermediário no tráfego entre cliente e servidor", correct: true }, { text: "Armazenar dados permanentemente", correct: false }, { text: "Fazer backup de arquivos", correct: false }, { text: "Servir apenas para impressão", correct: false }] },
  { question: "O que é um 'cookie' na web?", answers: [{ text: "Pequeno arquivo armazenado pelo navegador para salvar estado/identificação", correct: true }, { text: "Uma linguagem de programação", correct: false }, { text: "Um protocolo de rede", correct: false }, { text: "Um tipo de certificado digital", correct: false }] },
  { question: "Qual é a principal diferença entre software 'cliente' e 'servidor'?", answers: [{ text: "Cliente solicita serviços; servidor fornece serviços", correct: true }, { text: "Cliente é para Linux; servidor para Windows", correct: false }, { text: "Servidor sempre é móvel", correct: false }, { text: "Cliente armazena dados permanentemente", correct: false }] },
  { question: "O que significa 'HTTPS' em vez de 'HTTP'?", answers: [{ text: "Usa criptografia TLS/SSL para comunicação segura", correct: true }, { text: "É uma versão mais lenta", correct: false }, { text: "É apenas para FTP", correct: false }, { text: "Significa que a página é pública", correct: false }] },
  { question: "O que faz um UPS (No-break)?", answers: [{ text: "Fornece energia por curto período durante queda de energia", correct: true }, { text: "Aumenta temperatura do CPU", correct: false }, { text: "Armazena dados em nuvem", correct: false }, { text: "É um antivírus", correct: false }] },
  { question: "O que é 'IoT' (Internet das Coisas)?", answers: [{ text: "Dispositivos conectados que coletam/compartilham dados", correct: true }, { text: "Linguagem de programação", correct: false }, { text: "Um tipo de banco de dados", correct: false }, { text: "Provedor de internet", correct: false }] },
  { question: "O que significa 'SLA' em serviços de TI?", answers: [{ text: "Service Level Agreement (Acordo de Nível de Serviço)", correct: true }, { text: "System Level Application", correct: false }, { text: "Security Level Agreement", correct: false }, { text: "Service Link Access", correct: false }] },
  { question: "Qual é a responsabilidade de um administrador de sistemas (sysadmin)?", answers: [{ text: "Gerenciar servidores, redes e manter disponibilidade", correct: true }, { text: "Desenvolver jogos", correct: false }, { text: "Vender hardware", correct: false }, { text: "Design gráfico", correct: false }] },
  { question: "O que é 'container' (ex: Docker)?", answers: [{ text: "Ambiente isolado leve para executar aplicações", correct: true }, { text: "Tipo de banco de dados", correct: false }, { text: "Protocolo de rede", correct: false }, { text: "Placa de rede virtual", correct: false }] },
  { question: "O que significa 'CI/CD'?", answers: [{ text: "Integração Contínua / Entrega Contínua", correct: true }, { text: "Controle de Instalação / Configuração de Dados", correct: false }, { text: "Computação Inteligente / Cloud Delivery", correct: false }, { text: "Cliente/Servidor Delivery", correct: false }] },
  { question: "O que é 'phishing'?", answers: [{ text: "Ataque que tenta enganar usuários para obter informações sensíveis", correct: true }, { text: "Tipo de firewall", correct: false }, { text: "Backup automático", correct: false }, { text: "Atualização de sistema", correct: false }] },
  { question: "O que descreve 'desenvolvimento ágil' (Agile)?", answers: [{ text: "Metodologia iterativa com entregas frequentes e feedback", correct: true }, { text: "Processo que não aceita mudanças", correct: false }, { text: "Somente para hardware", correct: false }, { text: "Um tipo de linguagem", correct: false }] },
  { question: "Qual é a função de uma CDN (Content Delivery Network)?", answers: [{ text: "Distribuir conteúdo estático mais próximo do usuário para reduzir latência", correct: true }, { text: "Criptografar emails", correct: false }, { text: "Fornecer IPs", correct: false }, { text: "Gerenciar banco de dados", correct: false }] },
  { question: "O que é 'two-factor authentication' (2FA)?", answers: [{ text: "Autenticação que exige dois fatores diferentes (ex: senha + código)", correct: true }, { text: "Senha com duas palavras", correct: false }, { text: "Backup em duas fontes", correct: false }, { text: "Permissão de dois usuários", correct: false }] },
  { question: "O que é 'edge computing'?", answers: [{ text: "Processamento realizado próximo à fonte de dados para reduzir latência", correct: true }, { text: "Computação apenas no data center central", correct: false }, { text: "Backups remotos", correct: false }, { text: "Processamento gráfico avançado", correct: false }] },
  { question: "O que é 'BYOD' em empresas?", answers: [{ text: "Bring Your Own Device — uso de dispositivos pessoais no trabalho", correct: true }, { text: "Build Your Own Database", correct: false }, { text: "Backup Your Own Data", correct: false }, { text: "Buy Your Own Device", correct: false }] },
  { question: "O que faz um 'penetration test' (pentest)?", answers: [{ text: "Testar vulnerabilidades de segurança simulando ataques", correct: true }, { text: "Instalar hardware no servidor", correct: false }, { text: "Otimizador de performance", correct: false }, { text: "Gerador de logs", correct: false }] },
  { question: "Qual é a função do protocolo SSH?", answers: [{ text: "Acesso remoto seguro a um servidor", correct: true }, { text: "Transferência de arquivos sem segurança", correct: false }, { text: "Protocolo de email", correct: false }, { text: "Navegação web", correct: false }] },
  { question: "O que é 'hash' em segurança da informação?", answers: [{ text: "Valor fixo gerado a partir de dados (resumo) para verificação de integridade", correct: true }, { text: "Criptografia reversível", correct: false }, { text: "Tipo de firewall", correct: false }, { text: "Protocolo de rede", correct: false }] },
  { question: "O que significa 'BYOD'?", answers: [{ text: "Bring Your Own Device (usar dispositivos pessoais)", correct: true }, { text: "Backup Your Online Data", correct: false }, { text: "Build Your Own Database", correct: false }, { text: "Binary Yield On Demand", correct: false }] },
  { question: "O que é 'scale-out' em infraestrutura?", answers: [{ text: "Adicionar mais máquinas para aumentar capacidade (horizontal)", correct: true }, { text: "Substituir por máquina maior (vertical)", correct: false }, { text: "Diminuir número de servidores", correct: false }, { text: "Fazer snapshot de disco", correct: false }] },
  { question: "Qual é a vantagem de SSD sobre HDD?", answers: [{ text: "Maior velocidade e menor latência", correct: true }, { text: "Maior consumo de energia", correct: false }, { text: "Mais partes móveis", correct: false }, { text: "Menos confiável", correct: false }] },
  { question: "O que é 'hotfix'?", answers: [{ text: "Correção rápida para um problema crítico em produção", correct: true }, { text: "Backup agendado", correct: false }, { text: "Nova versão do hardware", correct: false }, { text: "Atualização de firmware não crítica", correct: false }] }
];

const programming = [
  { question: "O que é uma variável em programação?", answers: [{ text: "Local onde armazenamos um valor para uso posterior", correct: true }, { text: "Um tipo de banco de dados", correct: false }, { text: "Uma função sem retorno", correct: false }, { text: "Um navegador", correct: false }] },
  { question: "O que representa 'HTML'?", answers: [{ text: "Linguagem de marcação para estruturar páginas web", correct: true }, { text: "Linguagem de programação backend", correct: false }, { text: "Framework de CSS", correct: false }, { text: "Banco de dados relacional", correct: false }] },
  { question: "Qual é a função do CSS?", answers: [{ text: "Estilizar (visual) páginas web", correct: true }, { text: "Processar dados no servidor", correct: false }, { text: "Gerenciar banco de dados", correct: false }, { text: "Enviar emails", correct: false }] },
  { question: "O que é JavaScript?", answers: [{ text: "Linguagem de programação executada no navegador e também no servidor (Node.js)", correct: true }, { text: "Uma folha de estilos", correct: false }, { text: "Um protocolo de rede", correct: false }, { text: "Um sistema operacional", correct: false }] },
  { question: "O que é um 'loop' (laço) em programação?", answers: [{ text: "Estrutura que repete um bloco de código várias vezes", correct: true }, { text: "Uma condição que nunca termina", correct: false }, { text: "Uma biblioteca", correct: false }, { text: "Uma variável especial", correct: false }] },
  { question: "O que é 'if' em muitas linguagens?", answers: [{ text: "Estrutura condicional que executa código quando a condição é verdadeira", correct: true }, { text: "Forma de declarar funções", correct: false }, { text: "Operador matemático", correct: false }, { text: "Tipo de dado", correct: false }] },
  { question: "O que é uma função (function)?", answers: [{ text: "Bloco de código reutilizável que realiza uma tarefa", correct: true }, { text: "Um arquivo de configuração", correct: false }, { text: "Um tipo de variável", correct: false }, { text: "Um servidor", correct: false }] },
  { question: "O que significa 'API'?", answers: [{ text: "Application Programming Interface — interface para comunicação entre sistemas", correct: true }, { text: "Aplicativo Padrão Internacional", correct: false }, { text: "Arquivo de Processamento Interno", correct: false }, { text: "Adaptador de Processamento", correct: false }] },
  { question: "O que é versionamento (ex: Git)?", answers: [{ text: "Controle de versões de código para registrar histórico e colaborar", correct: true }, { text: "Backups automáticos", correct: false }, { text: "Deploy automático", correct: false }, { text: "Editor de texto", correct: false }] },
  { question: "O que representa 'OOP' (Programação Orientada a Objetos)?", answers: [{ text: "Paradigma que usa objetos com atributos e métodos", correct: true }, { text: "Paradigma funcional puro", correct: false }, { text: "Linguagem de montagem", correct: false }, { text: "Banco de dados não relacional", correct: false }] },
  { question: "O que é 'recursão' em programação?", answers: [{ text: "Função que chama a si mesma para resolver subproblemas", correct: true }, { text: "Loop infinito", correct: false }, { text: "Variável global", correct: false }, { text: "Método de criptografia", correct: false }] },
  { question: "O que é um 'array' (vetor)?", answers: [{ text: "Estrutura que armazena uma coleção ordenada de elementos", correct: true }, { text: "Banco de dados em nuvem", correct: false }, { text: "Uma linguagem", correct: false }, { text: "Um servidor web", correct: false }] },
  { question: "Qual é a finalidade de 'debugging'?", answers: [{ text: "Encontrar e corrigir erros no código", correct: true }, { text: "Fazer deploy em produção", correct: false }, { text: "Gerar documentação", correct: false }, { text: "Testar desempenho apenas", correct: false }] },
  { question: "O que é 'compilador'?", answers: [{ text: "Programa que traduz código-fonte para código de máquina/executável", correct: true }, { text: "Editor de texto", correct: false }, { text: "Servidor de banco de dados", correct: false }, { text: "Sistema de arquivos", correct: false }] },
  { question: "O que é 'interpretação' (linguagens interpretadas)?", answers: [{ text: "Execução do código linha a linha por um interpretador em tempo de execução", correct: true }, { text: "Tradução para linguagem natural", correct: false }, { text: "Compilação para binário", correct: false }, { text: "Backup automático", correct: false }] },
  { question: "O que é SQL?", answers: [{ text: "Linguagem para consultas em bancos de dados relacionais", correct: true }, { text: "Linguagem para estilizar páginas", correct: false }, { text: "Protocolo de rede", correct: false }, { text: "Ferramenta de deploy", correct: false }] },
  { question: "O que significa 'REST' em APIs RESTful?", answers: [{ text: "Representational State Transfer — estilo arquitetural para APIs", correct: true }, { text: "Real-time Server Transfer", correct: false }, { text: "Remote Execution Service", correct: false }, { text: "Rapid Execution Transfer", correct: false }] },
  { question: "O que é 'null' em programação?", answers: [{ text: "Representa ausência de valor/ponteiro vazio", correct: true }, { text: "Valor booleano verdadeiro", correct: false }, { text: "Tipo numérico", correct: false }, { text: "Função anônima", correct: false }] },
  { question: "O que faz o operador '==' (igualdade) na maioria das linguagens?", answers: [{ text: "Compara valores para igualdade (às vezes sem considerar tipo)", correct: true }, { text: "Atribui valor a variável", correct: false }, { text: "Compara identidades de objeto", correct: false }, { text: "Declara uma função", correct: false }] },
  { question: "O que é 'stack' e 'heap' em memória?", answers: [{ text: "Stack: memória para chamadas/variáveis locais; Heap: memória dinâmica alocada", correct: true }, { text: "Ambos são arquivos no disco", correct: false }, { text: "São tipos de processadores", correct: false }, { text: "Servidores de banco de dados", correct: false }] },
  { question: "O que é testes unitários?", answers: [{ text: "Testes que verificam unidades individuais de código (funções/classes)", correct: true }, { text: "Testes de integração apenas", correct: false }, { text: "Testes manuais de usabilidade", correct: false }, { text: "Deploy automático", correct: false }] },
  { question: "O que é 'refactoring'?", answers: [{ text: "Modificar código para melhorar estrutura sem alterar comportamento", correct: true }, { text: "Adicionar novas features", correct: false }, { text: "Remover testes", correct: false }, { text: "Atualizar hardware", correct: false }] },
  { question: "O que é 'callback' em JS?", answers: [{ text: "Função passada como argumento para ser executada depois", correct: true }, { text: "Valor de retorno de uma função", correct: false }, { text: "Tipo de dado", correct: false }, { text: "Uma biblioteca", correct: false }] },
  { question: "O que faz 'git commit'?", answers: [{ text: "Registra mudanças no repositório local com mensagem", correct: true }, { text: "Apaga o repositório", correct: false }, { text: "Atualiza o servidor remotamente", correct: false }, { text: "Cria uma branch automaticamente", correct: false }] },
  { question: "O que é programação orientada a eventos?", answers: [{ text: "Paradigma onde fluxo é determinado por eventos/ações do usuário", correct: true }, { text: "Execução sem eventos", correct: false }, { text: "Apenas para banco de dados", correct: false }, { text: "Subconjunto de IA", correct: false }] },
  { question: "O que é 'lambda' em algumas linguagens?", answers: [{ text: "Função anônima (pequena função inline)", correct: true }, { text: "Tipo de loop", correct: false }, { text: "Banco de dados", correct: false }, { text: "Comando de sistema", correct: false }] },
  { question: "O que é tempo de execução (runtime)?", answers: [{ text: "Período em que o programa está em execução", correct: true }, { text: "Momento de compilação", correct: false }, { text: "Tempo de deploy", correct: false }, { text: "Intervalo entre commits", correct: false }] },
  { question: "O que é 'null pointer exception'?", answers: [{ text: "Erro ao acessar referência nula (sem objeto)", correct: true }, { text: "Erro de compilação", correct: false }, { text: "Falha de hardware", correct: false }, { text: "Tipo de teste unitário", correct: false }] },
  { question: "O que é 'dependency injection'?", answers: [{ text: "Padrão para fornecer dependências a classes em vez de criá-las internamente", correct: true }, { text: "Injeção de SQL", correct: false }, { text: "Cópia de segurança de dependências", correct: false }, { text: "Ferramenta de deploy", correct: false }] },
  { question: "Qual padrão é usado para separar apresentação, lógica e dados em muitas aplicações?", answers: [{ text: "MVC (Model-View-Controller)", correct: true }, { text: "FTP", correct: false }, { text: "JSON", correct: false }, { text: "HTTP", correct: false }] },
  { question: "O que é 'Big O' (complexidade algorítmica)?", answers: [{ text: "Medida assintótica do tempo/espacial usado por um algoritmo", correct: true }, { text: "Formato de arquivo", correct: false }, { text: "Versão de linguagem", correct: false }, { text: "Protocolo de banco de dados", correct: false }] },
  { question: "Qual algoritmo é usado para busca binária (requer array ordenado)?", answers: [{ text: "Dividir e conquistar (binary search)", correct: true }, { text: "Bubble sort", correct: false }, { text: "Linear scan", correct: false }, { text: "Quick sort", correct: false }] },
  { question: "O que é 'heap sort' e 'quick sort'?", answers: [{ text: "Algoritmos de ordenação com abordagens diferentes (heap e divisão recursiva)", correct: true }, { text: "Protocolos de rede", correct: false }, { text: "Tipos de banco de dados", correct: false }, { text: "Editor de código", correct: false }] },
  { question: "O que é programação funcional?", answers: [{ text: "Paradigma que trata computação como avaliação de funções matemáticas sem efeitos colaterais", correct: true }, { text: "Programação apenas com o mouse", correct: false }, { text: "Somente orientada a objetos", correct: false }, { text: "Banco de dados funcional", correct: false }] },
  { question: "O que é 'garbage collection'?", answers: [{ text: "Processo automático que libera memória não mais usada", correct: true }, { text: "Processo de backup", correct: false }, { text: "Compilador JIT", correct: false }, { text: "Driver de GPU", correct: false }] },
  { question: "O que é 'SQL injection'?", answers: [{ text: "Vulnerabilidade onde entradas maliciosas manipulam consultas ao BD", correct: true }, { text: "Técnica de otimização de SQL", correct: false }, { text: "Atualização de drivers SQL", correct: false }, { text: "Backup automático de BD", correct: false }] },
  { question: "O que é 'type checking'?", answers: [{ text: "Verificação de tipos de dados para detectar incompatibilidades", correct: true }, { text: "Checagem de ortografia em código", correct: false }, { text: "Verificação de hardware", correct: false }, { text: "Teste de performance", correct: false }] },
  { question: "Qual é a vantagem de 'static typing'?", answers: [{ text: "Erros detectáveis em tempo de compilação e autocompletar melhor em IDEs", correct: true }, { text: "Maior velocidade de rede", correct: false }, { text: "Menor consumo de energia", correct: false }, { text: "Maior tamanho de arquivo", correct: false }] },
  { question: "O que é 'JIT' (Just-In-Time)?", answers: [{ text: "Compilação em tempo de execução para otimizar performance", correct: true }, { text: "Backup incremental", correct: false }, { text: "Linguagem de script", correct: false }, { text: "Serviço de deploy", correct: false }] },
  { question: "O que significa 'MVC'?", answers: [{ text: "Model-View-Controller — padrão arquitetural para separar responsabilidades", correct: true }, { text: "Main Variable Class", correct: false }, { text: "Memory Value Checker", correct: false }, { text: "Module Version Control", correct: false }] },
  { question: "O que é 'polyfill' em desenvolvimento web?", answers: [{ text: "Código que implementa APIs modernas em navegadores antigos", correct: true }, { text: "Tipo de banco de dados", correct: false }, { text: "Serviço de hospedagem", correct: false }, { text: "Ferramenta de design", correct: false }] },
  { question: "O que é 'cross-site scripting' (XSS)?", answers: [{ text: "Vulnerabilidade onde código malicioso é executado no navegador do usuário", correct: true }, { text: "Ataque DDoS", correct: false }, { text: "Erro de compilação", correct: false }, { text: "SQL injection", correct: false }] },
  { question: "O que é 'immutable data'?", answers: [{ text: "Dados que não podem ser alterados após criados", correct: true }, { text: "Dados criptografados", correct: false }, { text: "Dados apenas em cache", correct: false }, { text: "Dados temporários", correct: false }] },
  { question: "O que é 'event loop' em JavaScript?", answers: [{ text: "Mecanismo que gerencia execução de callbacks e tarefas assíncronas", correct: true }, { text: "Loop infinito que trava o navegador", correct: false }, { text: "Servidor web", correct: false }, { text: "Tipo de variável", correct: false }] },
  { question: "O que é 'promises' em JS?", answers: [{ text: "Objeto que representa eventual conclusão/falha de operação assíncrona", correct: true }, { text: "Tipo de variável síncrona", correct: false }, { text: "API para manipular DOM", correct: false }, { text: "Um editor de código", correct: false }] },
  { question: "Qual comando cria um novo branch no Git?", answers: [{ text: "git branch <nome>", correct: true }, { text: "git new <nome>", correct: false }, { text: "git create <nome>", correct: false }, { text: "git init <nome>", correct: false }] },
  { question: "O que é 'design pattern'?", answers: [{ text: "Solução reutilizável para problemas recorrentes em arquitetura de software", correct: true }, { text: "Tipo de banco de dados", correct: false }, { text: "Editor com tema", correct: false }, { text: "Framework web", correct: false }] },
  { question: "O que é 'singleton' pattern?", answers: [{ text: "Padrão que garante única instância de uma classe", correct: true }, { text: "Padrão para múltiplas instâncias", correct: false }, { text: "Tipo de teste", correct: false }, { text: "Protocolo de rede", correct: false }] },
  { question: "O que é 'unit test' vs 'integration test'?", answers: [{ text: "Unit test isola unidades; integration testa integração entre componentes", correct: true }, { text: "Unit testa integrações; integration testa unidade", correct: false }, { text: "Ambos iguais", correct: false }, { text: "Testes de performance", correct: false }] },
  { question: "O que é 'RESTful API'?", answers: [{ text: "API que segue princípios REST usando HTTP e recursos", correct: true }, { text: "API que usa FTP", correct: false }, { text: "Banco de dados relacional", correct: false }, { text: "Linguagem de programação", correct: false }] },
  { question: "O que é 'webhook'?", answers: [{ text: "Callback HTTP acionado por eventos para notificar serviços", correct: true }, { text: "Protocolo de streaming", correct: false }, { text: "Banco de dados em tempo real", correct: false }, { text: "Tipo de autenticação", correct: false }] },
  { question: "O que é 'minificação' de código?", answers: [{ text: "Remover espaços e comentários para reduzir tamanho de arquivos", correct: true }, { text: "Adicionar comentários", correct: false }, { text: "Compilar para bytecode", correct: false }, { text: "Executar testes", correct: false }] },
  { question: "O que é 'responsive design'?", answers: [{ text: "Design que adapta interface para diferentes tamanhos de tela", correct: true }, { text: "Design apenas para desktop", correct: false }, { text: "Design apenas para impressão", correct: false }, { text: "Design sem CSS", correct: false }] },
  { question: "Qual linguagem é tipicamente usada para análise de dados e IA (entre as opções)?", answers: [{ text: "Python", correct: true }, { text: "HTML", correct: false }, { text: "CSS", correct: false }, { text: "SQL apenas", correct: false }] },
  { question: "O que é 'pair programming'?", answers: [{ text: "Técnica onde dois desenvolvedores trabalham juntos no mesmo código", correct: true }, { text: "Dois códigos funcionando em paralelo", correct: false }, { text: "Deploy em pares", correct: false }, { text: "Backup duplicado", correct: false }] }
];

// ----------------- Combine as listas (atualmente 100 perguntas) -----------------
const aiQuestions = [
  // 350 perguntas de IA serão adicionadas em seguida (eu prosseguirei com elas em blocos).
  // Por enquanto este array pode ficar vazio ou receber perguntas adicionais.
];

const allQuestionsPool = [...techGeneral, ...programming, ...aiQuestions];

// ----------------- Seleção do quiz: 5 perguntas por rodada -----------------
const menu = document.getElementById("menu");
const startBtn = document.getElementById("start-btn");
const quiz = document.getElementById("quiz");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestions = [];
let currentQuestionIndex = 0;
let correctCount = 0;

// Iniciar jogo
startBtn.addEventListener("click", () => startGame());

function startGame() {
  // combinar pool dinâmico (se aiQuestions for preenchido futuramente)
  const pool = [...allQuestionsPool];
  // embaralhar e pegar 5
  currentQuestions = shuffle(pool).slice(0, 5);
  currentQuestionIndex = 0;
  correctCount = 0;
  menu.classList.add("hidden");
  quiz.classList.remove("hidden");
  nextButton.style.display = "none";
  showQuestion();
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function showQuestion() {
  resetState();
  const currentQuestion = currentQuestions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  // embaralhar respostas
  const shuffledAnswers = shuffle([...currentQuestion.answers]);
  shuffledAnswers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => selectAnswer(button, answer.correct));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(button, correct) {
  const allButtons = document.querySelectorAll(".answer-btn");
  allButtons.forEach(btn => btn.disabled = true);

  if (correct) {
    button.classList.add("correct");
    correctCount++;
  } else {
    button.classList.add("incorrect");
    // destacar a correta
    const currentQuestion = currentQuestions[currentQuestionIndex];
    currentQuestion.answers.forEach(ans => {
      if (ans.correct) {
        const correctButton = Array.from(allButtons).find(b => b.textContent === ans.text);
        if (correctButton) correctButton.classList.add("correct");
      }
    });
  }

  nextButton.style.display = "block";
}

// próxima pergunta / fim de rodada
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.innerHTML = `🎯 Fim da rodada!<br>✅ Acertos: <b>${correctCount}</b><br>❌ Erros: <b>${currentQuestions.length - correctCount}</b><br><br><small>Desenvolvido por: João Eduardo Geraldi</small>`;
  nextButton.textContent = "Voltar ao menu";
  nextButton.style.display = "block";
  nextButton.onclick = () => {
    quiz.classList.add("hidden");
    menu.classList.remove("hidden");
    nextButton.onclick = null;
    nextButton.textContent = "Próxima Pergunta";
  };
}

// registrar Service Worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('Service Worker registrado!', reg))
      .catch(err => console.log('Erro ao registrar SW', err));
  });
}
