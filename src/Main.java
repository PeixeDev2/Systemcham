import java.util.Scanner;

public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);

    int opcao=0;
    GerenciadorChamados gerenciador= new GerenciadorChamados();

    do {
        System.out.println("\n=== MENU ===");
        System.out.println("1 - Abrir novo chamado");
        System.out.println("2 - Listar chamados e rodar triagem");
        System.out.println("3 - Fechar um chamado pelo ID");
        System.out.println("4 - Sair");

        opcao = scanner.nextInt();
        scanner.nextLine();

        switch (opcao){
            case 1:
                System.out.println("Por favor insira o titulo do chamado:");
                String titulo=scanner.nextLine();

                System.out.println("Por favor insira o nome do do solicitante:");
                String solicitante=scanner.nextLine();

                System.out.println("Por favor insira o seu relato:");
                String relato=scanner.nextLine();

                System.out.println("Por favor insira a data:");
                String dataChamado=scanner.nextLine();

                System.out.println("Por favor insira a urgencia(BAIXA - MEDIA - ALTA:");
                String urgencia=scanner.nextLine();

                gerenciador.abrirChamado(titulo,solicitante,relato,dataChamado,urgencia);

                break;

            case 2:
                gerenciador.listarChamados();
                break;

            case 3:

                System.out.println("Por favor digite o Id do chamado que deseja fechar-lo:");
                int idBuscado=scanner.nextInt();
                scanner.nextLine();

                System.out.println("Digite a resposta do chamado:");
                String resposta= scanner.nextLine();
                boolean fechou=gerenciador.fecharChamado(idBuscado,resposta);
                if (!fechou){
                    System.out.println("Chamado não encontrado ou já fechado!");
                }


                break;

            case 4:
                System.out.println("Encerrando Sistema...");
                break;

            default:
                System.out.println("Opção inválida. Tente novamente!");
        }

    }while(opcao != 4);


}