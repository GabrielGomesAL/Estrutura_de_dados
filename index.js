function gerarCalendario2025() {

    const meses = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    const diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    console.log("==========================================");
    console.log("          CALENDÁRIO 2025");
    console.log("==========================================");


    for (let mes = 0; mes < 12; mes++) {
        console.log(`\n\n----------- ${meses[mes]} -----------`);
        console.log(diasSemana.join("\t"));


        const primeiroDia = new Date(2025, mes, 1).getDay();
        

        let calendarioMes = [];
        let linhaAtual = "";
        

        
        for (let i = 0; i < primeiroDia; i++) {
            linhaAtual += "\t";
        }


        for (let dia = 1; dia <= diasPorMes[mes]; dia++) {
            linhaAtual += dia + "\t";
            

            if ((primeiroDia + dia) % 7 === 0 || dia === diasPorMes[mes]) {
                calendarioMes.push(linhaAtual);
                linhaAtual = "";
            }
        }

        calendarioMes.forEach(linha => console.log(linha));
    }

    console.log("\n==========================================");
    console.log("    Fim do Calendário 2025");
    console.log("==========================================");
}


gerarCalendario2025();