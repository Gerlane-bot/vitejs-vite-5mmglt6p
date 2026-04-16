function Projetos() {

    const projetos = [
        { nome: "Projeto 1", descricao: "Meu primeiro projeto" },
            { nome: "Projeto 2", descricao: "Site em React" }
              ];

                return (
                    <section>
                          <h2>Meus Projetos</h2>

                                {projetos.map((projeto, index) => (
                                        <div key={index}>
                                                  <h3>{projeto.nome}</h3>
                                                            <p>{projeto.descricao}</p>
                                                                    </div>
                                                                          ))}

                                                                              </section>
                                                                                );
                                                                                }

                                                                                export default Projetos;
}