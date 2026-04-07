import { HomePage } from "../pageObjects/homePage"



describe('Final task- GL', () => {
  it('passes', () => {
    cy.visit('https://demoqa.com/automation-practice-form')

    HomePage.nameField.type("Gustavs");
    HomePage.surnameField.type("Līdaka");
    HomePage.emailField.type("gustavs.lidaka@va.lv");
    HomePage.genderBtn.contains("Male").click();
    HomePage.numberField.type("3711234567");
    HomePage.dateBtn.click();
    HomePage.monthBtn.select("February");
    HomePage.yearBtn.select("1930");
    HomePage.dayBtn.click();
    HomePage.subjectBtn.type("Economics{enter}");
    HomePage.hobbiesBtn.contains("Music").click();
    HomePage.imageBtn.selectFile("cypress/files/Ruja_GL.jpg");
    HomePage.commentField.type("Makšķeres iela 2");
    HomePage.stateBtn.click();
    HomePage.drpBtn.contains("NCR").click();
    HomePage.cityBtn.click();
    HomePage.drpBtn.contains("Delhi").click();
    HomePage.submitBtn.click();

    HomePage.confRow("Student Name","Gustavs Līdaka");
    HomePage.confRow("Student Email","gustavs.lidaka@va.lv");
    HomePage.confRow("Gender","Male");
    HomePage.confRow("Mobile","3711234567");
    HomePage.confRow("Date of Birth","28 February,1930");
    HomePage.confRow("Subjects","Economics");
    HomePage.confRow("Hobbies","Music");
    HomePage.confRow("Picture","Ruja_GL.jpg");
    HomePage.confRow("Address","Makšķeres iela 2");
    HomePage.confRow("State and City","NCR Delhi");
  })
})