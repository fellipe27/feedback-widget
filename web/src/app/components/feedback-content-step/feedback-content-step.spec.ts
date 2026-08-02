import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FeedbackContentStep } from './feedback-content-step'

describe('FeedbackContentStep', () => {
  let component: FeedbackContentStep
  let fixture: ComponentFixture<FeedbackContentStep>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackContentStep]
    }).compileComponents()

    fixture = TestBed.createComponent(FeedbackContentStep)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
