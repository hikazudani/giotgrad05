#include <Arduino.h>
#include "EmonLib.h"

EnergyMonitor SCT013;
int pinSCT = 36; // Pino analógico conectado ao SCT-013
int tensao = 127;
int potencia;
double ICAL = 20.0; // Constante de calibração para 20A/1V

void setup()
{
    Serial.begin(115200);
    analogReadResolution(12); // Ajusta para 10 bits, como no Arduino
    SCT013.current(pinSCT, ICAL);
}
void loop()
{
    double Irms = SCT013.calcIrms(2500); // Aumente o número de amostras para estabilidade
    if (Irms != 0)
    {
        potencia = Irms * tensao; // Calcula a potência instantânea

        Serial.print("Corrente = ");
        Serial.print(Irms);
        Serial.println(" A");

        Serial.print("Potencia = ");
        Serial.print(potencia);
        Serial.println(" W\n");
    }
    else
    {
        Serial.println("Erro: Corrente nula!");
    }

    delay(1000); // Delay maior para facilitar a leitura
}