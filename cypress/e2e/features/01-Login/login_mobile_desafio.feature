# language: pt
@mobile-web
Funcionalidade: Experiência Mobile Web no SauceDemo

  @responsivo
  Esquema do Cenário: Login e layout vertical em diferentes telas (<dispositivo>)
    Dado que acesso o SauceDemo em um dispositivo "<dispositivo>"
    Quando realizo login mobile com o usuário "standard_user" e senha "secret_sauce"
    Então devo ser redirecionado para a vitrine de produtos mobile
    E os produtos devem ser exibidos em uma única coluna vertical

    Exemplos:
      | dispositivo |
      | iphone-xr   |
      | samsung-s10 |
      | [360, 740]  |

  @menu-mobile
  Cenário: Abrir menu hambúrguer e realizar logout no iPhone
    Dado que acesso o SauceDemo em um dispositivo "iphone-xr"
    Quando realizo login mobile com o usuário "standard_user" e senha "secret_sauce"
    E abro o menu hambúrguer e clico em Logout
    Então devo retornar para a tela de login do SauceDemo