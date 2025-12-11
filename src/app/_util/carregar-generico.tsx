import { ca } from "date-fns/locale"

export async function carregarGenerico(url: String) {
    

    try{
        const resposta = await fetch(url.toString())
        if (!resposta.ok) {
            if(resposta.status === 404){
                throw new Error("Recurso não encontrado. Verifique a URL fornecida.")
            }else if(resposta.status === 500){
                throw new Error("Erro no servidor. Tente novamente mais tarde.")
            }else if(resposta.status === 429){
                throw new Error("Muitas requisições. Aguarde alguns instantes antes de tentar novamente.")
            }else{
                throw new Error(`Erro ao buscar dados: ${resposta.status} ${resposta.statusText}`)
            }
        }

        const dados = await resposta.json()
        return dados
    }
    catch (erro) {
        const mensagem = erro instanceof Error ? erro.message : String(erro)
        throw new Error(`Falha na requisição: ${mensagem}`)
    }

}

