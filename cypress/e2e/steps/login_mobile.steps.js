import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que acesso o SauceDemo em um dispositivo {string}", (dispositivo) => {
  try {
    const [width, height] = JSON.parse(dispositivo);
    cy.viewport(width, height);
  } catch {
    cy.viewport(dispositivo);
  }

  cy.visit("https://www.saucedemo.com/");
  cy.log(`📱 Viewport configurado para: ${dispositivo}`);
});

When("realizo login mobile com o usuário {string} e senha {string}", (usuario, senha) => {
  cy.get('[data-test="username"]').clear().type(usuario);
  cy.get('[data-test="password"]').clear().type(senha);
  cy.get('[data-test="login-button"]').click();
});

Then("devo ser redirecionado para a vitrine de produtos mobile", () => {
  cy.url().should("include", "/inventory.html");
});

// Then("os produtos devem ser exibidos em uma única coluna vertical", () => {
//   cy.get(".inventory_list").then(($list) => {
//     const listWidth = $list.width();
//     cy.get(".inventory_item").each(($item) => {
//       expect($item.width()).to.be.closeTo(listWidth, 30);
//     });
//   });
// });

Then("os produtos devem ser exibidos em uma única coluna vertical", () => {
  cy.get(".inventory_item").then(($items) => {
    const posicoes = [...$items].map((el) => Cypress.$(el).offset());

    // 1) Todos os cards estão alinhados na mesma posição horizontal (mesma coluna)
    posicoes.forEach(({ left }) => {
      expect(left).to.be.closeTo(posicoes[0].left, 2);
    });

    // 2) Cada card começa abaixo do anterior (empilhamento vertical)
    posicoes.forEach(({ top }, i) => {
      if (i > 0) {
        expect(top).to.be.greaterThan(posicoes[i - 1].top);
      }
    });
  });
});


//login_mobile_desafio

When("abro o menu hambúrguer e clico em Logout", () => {
  cy.get("#react-burger-menu-btn").should("be.visible").click();
  cy.get('[data-test="logout-sidebar-link"]').should("be.visible").click();
});

Then("devo retornar para a tela de login do SauceDemo", () => {
  cy.get('[data-test="login-button"]').should("be.visible");
});