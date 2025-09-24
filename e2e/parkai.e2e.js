// Test E2E per ParkAI
const { device, element, by, waitFor } = require('detox');

describe('ParkAI E2E Tests', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should show home screen with parking list', async () => {
    await waitFor(element(by.text('Parcheggi Vicini')))
      .toBeVisible()
      .withTimeout(5000);
    
    await expect(element(by.text('Parcheggio Torre Pendente'))).toBeVisible();
  });

  it('should navigate to parking details', async () => {
    await element(by.text('Parcheggio Torre Pendente')).tap();
    
    await waitFor(element(by.text('Dettagli Parcheggio')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('should complete booking flow', async () => {
    // Naviga ai dettagli parcheggio
    await element(by.text('Parcheggio Torre Pendente')).tap();
    
    // Prenota il parcheggio
    await element(by.text('Prenota Posto')).tap();
    
    // Conferma prenotazione
    await element(by.text('Conferma')).tap();
    
    // Verifica conferma
    await waitFor(element(by.text('Prenotazione Confermata!')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('should handle payment flow', async () => {
    // Simula flusso di pagamento
    await element(by.text('Parcheggio Torre Pendente')).tap();
    await element(by.text('Prenota Posto')).tap();
    await element(by.text('Conferma')).tap();
    
    // Naviga al pagamento
    await element(by.text('Paga Ora')).tap();
    
    // Compila dati carta
    await element(by.id('card-number-input')).typeText('1234567890123456');
    await element(by.id('expiry-input')).typeText('12/25');
    await element(by.id('cvv-input')).typeText('123');
    await element(by.id('cardholder-input')).typeText('Mario Rossi');
    
    // Conferma pagamento
    await element(by.text('Paga')).tap();
    
    // Verifica conferma pagamento
    await waitFor(element(by.text('Pagamento Confermato!')))
      .toBeVisible()
      .withTimeout(5000);
  });

  it('should show navigation guide', async () => {
    // Completa prenotazione
    await element(by.text('Parcheggio Torre Pendente')).tap();
    await element(by.text('Prenota Posto')).tap();
    await element(by.text('Conferma')).tap();
    
    // Avvia navigazione
    await element(by.text('Vai al Parcheggio')).tap();
    
    // Verifica schermata navigazione
    await waitFor(element(by.text('Navigazione')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('should update parking availability in real-time', async () => {
    // Verifica indicatore connessione
    await waitFor(element(by.text('Aggiornamenti in tempo reale')))
      .toBeVisible()
      .withTimeout(5000);
    
    // Verifica che i dati si aggiornino
    await waitFor(element(by.text('12 disponibili')))
      .toBeVisible()
      .withTimeout(10000);
  });
});
