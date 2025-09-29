export default function LandpageJob(){
  return(
    <>
      <div className="flex flex-col h-screen w-screen text-center pt-24">
          <span className="text-2xl"><b>O que é Qualidade de Software?</b></span>
          <p className="self-center text-justify w-2/3">
            Qualidade de Software é o conjunto de práticas, métodos e processos que garantem que um sistema seja desenvolvido com eficiência, confiabilidade e alinhamento às expectativas do cliente.
            <br/>
            Na prática, significa que cada fase do ciclo de vida do software — desde a análise de requisitos até os testes finais — precisa seguir padrões e métricas que assegurem:
          </p>
          <ul className="list-inside list-disc text-justify self-center py-3 w-2/3">
            <li><b>Confiabilidade:</b> o sistema funciona sem falhas críticas.</li>
            <li><b>Usabilidade:</b> a experiência do usuário é intuitiva.</li>
            <li><b>Manutenibilidade:</b> o código é limpo, documentado e fácil de evoluir.</li>
            <li><b>Eficiência:</b> o software utiliza bem os recursos disponíveis.</li>
            <li><b>Segurança:</b> proteção contra falhas e ataques externos.</li>
          </ul>
          <p className="self-center text-justify w-2/3">Ou seja, qualidade não é apenas “testar no final”, mas adotar uma cultura contínua de boas práticas.</p>
          <hr className="self-center my-5 w-2/3"/>
          <span className="text-2xl"><b>Vantagens da Qualidade de Software no Desenvolvimento</b></span>
          <p className="self-center text-justify w-2/3">
            Investir em qualidade traz benefícios claros, tanto para empresas quanto para usuários:
          </p>
          <ul className="list-inside list-decimal text-justify self-center py-3 w-2/3">
            <li><b>Redução de custos a longo prazo:</b> problemas descobertos na fase de produção custam até 10x mais para serem corrigidos do que em fases iniciais.</li>
            <li><b>Aumento da satisfação do cliente:</b> sistemas confiáveis geram confiança e fidelidade.</li>
            <li><b>Maior produtividade da equipe:</b> menos retrabalho e mais foco em inovação.</li>
            <li><b>Menor tempo de entrega:</b> com processos ágeis e testes automatizados, o desenvolvimento é mais rápido.</li>
            <li><b>Competitividade no mercado:</b> empresas que entregam softwares de qualidade se destacam.</li>
          </ul>
          <hr className="self-center my-5 w-2/3"/>
          <span className="text-2xl"><b>Principais cargos na área de Qualidade de Software</b></span>
          <p className="self-center text-justify w-2/3">
            Dentro desse universo, existem diversos papéis responsáveis por garantir que o produto final chegue ao mercado com excelência. Entre os principais:
          </p>
          <ul className="list-inside list-disc text-justify self-center py-3 w-2/3">
            <li><b>Analista de Qualidade de Software (QA Analyst):</b> responsável por elaborar planos de testes, identificar falhas e garantir a conformidade do sistema.</li>
            <li><b>Engenheiro de Testes (Test Engineer):</b> cria e executa testes manuais e automatizados.</li>
            <li><b>QA Automation Engineer:</b> especialista em automação de testes, essencial em times ágeis e DevOps.</li>
            <li><b>Especialista em Qualidade/QA Lead:</b> coordena a estratégia de qualidade, orienta a equipe e define métricas de sucesso.</li>
            <li><b>Gerente de QA:</b> lidera o setor de qualidade e integra as práticas com as demais áreas de desenvolvimento.</li>
          </ul>
          <hr className="self-center my-5 w-2/3"/>
          <span className="text-2xl"><b>Faixa salarial na área de Qualidade de Software no Brasil (2025)</b></span>
          <p className="self-center text-justify w-2/3">
            Os valores podem variar bastante de acordo com região, senioridade e tipo de empresa (startup, multinacional, fintech etc.). Segundo dados atualizados de mercado:
          </p>
          <ul className="list-inside list-disc text-justify self-center py-3 w-2/3">
            <li><b>Analista de QA Júnior:</b> R$ 3.000 – R$ 5.000</li>
            <li><b>Analista de QA Pleno:</b> R$ 5.000 – R$ 8.000</li>
            <li><b>Analista de QA Sênior:</b> R$ 8.000 – R$ 12.000</li>
            <li><b>Engenheiro de Automação de Testes:</b> R$ 9.000 – R$ 14.000</li>
            <li><b>QA Lead / Especialista:</b> R$ 12.000 – R$ 18.000</li>
            <li><b>Gerente de QA: R$ 15.000 – R$ 25.000+</b></li>
          </ul>
      </div>
    </>
  );
}