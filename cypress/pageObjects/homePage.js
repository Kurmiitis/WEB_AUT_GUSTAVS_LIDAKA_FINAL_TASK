import { BasePage } from "./basePage";

export class HomePage extends BasePage{
    static get url() {
    return "/#/";
}

static get nameField(){
    return cy.get("#firstName");
}

static get surnameField(){
    return cy.get("#lastName");
}

static get emailField(){
    return cy.get("#userEmail");
}

static get genderBtn(){
    return cy.get("[class='form-check-label']");
}

static get numberField(){
    return cy.get("#userNumber");
}

static get dateBtn(){
    return cy.get("#dateOfBirthInput");
}

static get monthBtn(){
    return cy.get("[class='react-datepicker__month-select']")
}

static get yearBtn(){
    return cy.get("[class='react-datepicker__year-select']");
}

static get dayBtn(){
    return cy.get("[class='react-datepicker__day react-datepicker__day--028']").not("[class='react-datepickerday--outside-month']");
}

static get subjectBtn(){
    return cy.get("#subjectsContainer");
}

static get hobbiesBtn(){
    return cy.get("[class='col-md-9 col-sm-12']")
}

static get imageBtn(){
    return cy.get("#uploadPicture");
}

static get commentField(){
    return cy.get("#currentAddress");
}

static get stateBtn(){
    return cy.get("[class='css-13cymwt-control']");
}

static get drpBtn(){
    return cy.get("[class='css-1nmdiq5-menu']");
}

static get cityBtn(){
    return cy.get("[class='css-13cymwt-control']");
}

static get submitBtn(){
    return cy.get("#submit");
}

static get tabula(){
    return cy.get("[class='modal-body']");
}

static confRow(label, value){
    this.tabula.contains('td',label).next('td').should('have.text',value);
}
}