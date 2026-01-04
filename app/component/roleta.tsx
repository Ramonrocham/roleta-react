import { item } from "../type/item";

export const Roleta = ({list}: {list: item[]}) => {
    const cores = [
        '#ef4444', // Vermelho
        '#3b82f6', // Azul
        '#22c55e', // Verde
        '#eab308', // Amarelo
        '#a855f7', // Roxo
        '#f97316'  // Laranja
    ]

    function quantidadeDeItens() {
        const tamanhoFatia = 360 / list.length;
        let resultado = '';
        for(let i = 0; i < list.length; i++) {
            let cor = cores[i % cores.length];

            if(i % list.length === 0) {
                cor = '#2E2D4D';
            }

            const inicio = i * tamanhoFatia;
            const fim = inicio + tamanhoFatia;
            resultado += ` ${cor} ${inicio}deg ${fim}deg, `
        }
        return resultado.slice(0, -2);
        
    }
    const tamanhoFatia = 360 / list.length;
                
                // O CÁLCULO MÁGICO
                // O ângulo é o início da fatia + metade dela
                const anguloCentral = (0 * tamanhoFatia) + (tamanhoFatia / 2);
    
    return <div className="w-80 h-80 rounded-full"
    style={{ background: `conic-gradient(${quantidadeDeItens()})` }}
    >
        
    </div>
}


/*
<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        style={{transform: `rotate(${anguloCentral}deg) translateY(-120px)`}}>
        {list[0].data}
        </div>*/