# language: pt
@mobile-web
Funcionalidade: Experiência Mobile Web no SauceDemo
  Como um usuário acessando pelo celular
  Eu quero fazer login e navegar no SauceDemo
  Para garantir que o layout responsivo funcione corretamente

    @coluna-unica
  Cenário: Login bem-sucedido e layout em coluna única no iPhone
    Dado que acesso o SauceDemo em um dispositivo "iphone-xr"
    Quando realizo login mobile com o usuário "standard_user" e senha "secret_sauce"
    Então devo ser redirecionado para a vitrine de produtos mobile
    E os produtos devem ser exibidos em uma única coluna vertical