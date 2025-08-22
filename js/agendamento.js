// Sistema de agendamento
document.addEventListener('DOMContentLoaded', function() {
  const agendamentoForm = document.getElementById('agendamento-form');

  if (agendamentoForm) {
    // Configurar data mínima para o campo de data (hoje)
    const dataInput = document.getElementById('agenda-data');
    if (dataInput) {
      const hoje = new Date();
      const ano = hoje.getFullYear();
      let mes = hoje.getMonth() + 1;
      let dia = hoje.getDate();

      // Adicionar zero à esquerda se necessário
      if (mes < 10) mes = '0' + mes;
      if (dia < 10) dia = '0' + dia;

      dataInput.min = `${ano}-${mes}-${dia}`;
    }

    agendamentoForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Coletar dados do formulário
      const nome = document.getElementById('agenda-nome').value;
      const email = document.getElementById('agenda-email').value;
      const telefone = document.getElementById('agenda-telefone').value;
      const data = document.getElementById('agenda-data').value;
      const hora = document.getElementById('agenda-hora').value;
      const mensagem = document.getElementById('agenda-mensagem').value;
      const imovel = document.getElementById('agenda-imovel').value || 'Imóvel não especificado';

      // Formatar a data para exibição
      const dataFormatada = formatarData(data);

      // Criar mensagem para WhatsApp
      const texto = `Olá! Gostaria de agendar uma visita:\n\n*Imóvel:* ${imovel}\n*Nome:* ${nome}\n*E-mail:* ${email}\n*Telefone:* ${telefone}\n*Data:* ${dataFormatada}\n*Hora:* ${hora}\n*Mensagem:* ${mensagem}`;

      // Codificar a mensagem para URL
      const textoCodificado = encodeURIComponent(texto);

      // Número do WhatsApp (substitua pelo número real)
      const numeroWhatsApp = '5561996813392';

      // Redirecionar para WhatsApp
      window.open(`https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`, '_blank');

      // Limpar formulário
      this.reset();
      document.getElementById('agenda-imovel').value = '';

      // Mensagem de confirmação
      alert('Agendamento enviado! Você será redirecionado para o WhatsApp.');
    });
  }

  // Função para formatar data
  function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }
});
