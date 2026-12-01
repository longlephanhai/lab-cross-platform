import { COLORS } from '../constants/theme';

export type Gender = 'male' | 'female';

export interface BmiResult {
  bmiText: string;
  resultText: string;
  resultColor: string;
  interpretation: string;
}


export class CalculatorBrain {
  private readonly _bmi: number;

  constructor(heightCm: number, weightKg: number) {
    const heightMeters = heightCm / 100;
    this._bmi = weightKg / (heightMeters * heightMeters);
  }

  calculateBMI(): string {
    return this._bmi.toFixed(1);
  }

  getResult(): string {
    if (this._bmi >= 25) {
      return 'OVERWEIGHT';
    }
    if (this._bmi > 18.5) {
      return 'NORMAL';
    }
    return 'UNDERWEIGHT';
  }

  getResultColor(): string {
    if (this._bmi >= 25) {
      return COLORS.resultOverweight;
    }
    if (this._bmi > 18.5) {
      return COLORS.resultNormal;
    }
    return COLORS.resultUnderweight;
  }

  getInterpretation(): string {
    if (this._bmi >= 25) {
      return 'Cân nặng đang cao hơn mức bình thường. Hãy tăng cường vận động và điều chỉnh chế độ ăn uống.';
    }
    if (this._bmi > 18.5) {
      return 'Chỉ số cơ thể ở mức bình thường và cân đối. Hãy tiếp tục duy trì lối sống lành mạnh nhé!';
    }
    return 'Cân nặng đang thấp hơn mức bình thường. Bạn nên bổ sung thêm dinh dưỡng hợp lý.';
  }

  evaluate(): BmiResult {
    return {
      bmiText: this.calculateBMI(),
      resultText: this.getResult(),
      resultColor: this.getResultColor(),
      interpretation: this.getInterpretation(),
    };
  }
}

