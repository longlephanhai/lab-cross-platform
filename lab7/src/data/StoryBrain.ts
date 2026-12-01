import { Story } from '../models/Story';

export type ChoiceNumber = 1 | 2;

const NEXT_STORY_MAP: Record<number, Record<ChoiceNumber, number>> = {
  0: { 1: 2, 2: 1 },
  1: { 1: 2, 2: 3 },
  2: { 1: 5, 2: 4 },
};


export class StoryBrain {
  private _storyNumber = 0;

  private readonly _storyData: Story[] = [
    new Story(
      'Your car has blown a tire on a winding road in the middle of nowhere with no cell phone reception. You decide to hitchhike. A rusty pickup truck rumbles to a stop next to you. A man with a wide brimmed hat with soulless eyes opens the passenger door for you and asks: "Need a ride, boy?".',
      "I'll hop in. Thanks for the help!",
      "Better ask him if he's a murderer first."
    ),
    new Story(
      'He nods slowly, unfazed by the question.',
      "At least he's honest. I'll climb in.",
      'Wait, I know how to change a tire.'
    ),
    new Story(
      'As you begin to drive, the stranger starts talking about his relationship with his mother. He gets angrier and angrier by the minute. He asks you to open the glovebox. Inside you find a bloody knife, two severed fingers, and a cassette tape of Elton John. He reaches for the glove box.',
      'I love Elton John! Hand him the cassette tape.',
      "It's him or me! You take the knife and stab him."
    ),
    new Story(
      'What? Such a cop out! Did you know traffic accidents are the second leading cause of accidental death for most adult age groups?',
      'Restart',
      ''
    ),
    new Story(
      'As you smash through the guardrail and careen towards the jagged rocks below you reflect on the dubious wisdom of stabbing someone while they are driving a car you are in.',
      'Restart',
      ''
    ),
    new Story(
      'You bond with the murderer while crooning verses of "Can you feel the love tonight". He drops you off at the next town. Before you go he asks you if you know any good places to dump bodies. You reply: "Try the pier".',
      'Restart',
      ''
    ),
  ];

  getStory(): string {
    return this._storyData[this._storyNumber].storyTitle;
  }

  getChoice1(): string {
    return this._storyData[this._storyNumber].choice1;
  }

  getChoice2(): string {
    return this._storyData[this._storyNumber].choice2;
  }

  getStoryNumber(): number {
    return this._storyNumber;
  }

  buttonShouldBeVisible(): boolean {
    return this._storyNumber === 0 || this._storyNumber === 1 || this._storyNumber === 2;
  }

  nextStory(choiceNumber: ChoiceNumber): void {
    const transitions = NEXT_STORY_MAP[this._storyNumber];
    if (transitions) {
      this._storyNumber = transitions[choiceNumber];
      return;
    }

    this.restart();
  }

  restart(): void {
    this._storyNumber = 0;
  }
}

