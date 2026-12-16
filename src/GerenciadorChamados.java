import java.util.ArrayList;

public class GerenciadorChamados {

    private ArrayList<Chamado> fila = new ArrayList<>();
    private int proximoId = 1;


    public void abrirChamado(String titulo, String solicitante, String relato, String dataChamado, String urgencia) {
        Chamado novoChamado = new Chamado(this.proximoId, titulo, solicitante, relato, dataChamado, urgencia);
        this.proximoId++;
        this.fila.add(novoChamado);
    }

    public void listarChamados() {


        if (this.fila.isEmpty()) {
            return;
        }
        int abertos = 0;
        for (Chamado c : this.fila) {
            ;
            if ("ABERTO".equalsIgnoreCase(c.getStatus())) {
                c.verfificarTriagem();
                abertos++;
            }
        }
        System.out.println("Existem " + abertos + " chamados abertos!");

    }

    public boolean fecharChamado(int idBuscado, String resposta) {
        if (this.fila.isEmpty()) {
            System.out.println("Não há chamados na fila!");
        }
        for (Chamado c : fila) {
            if (c.getId() == idBuscado && "ABERTO".equalsIgnoreCase(c.getStatus())) {
                c.fecharChamado(resposta);
                System.out.println("Chamado fechado com sucesso!");
                return true;

            }

        }return false;
    }


}
