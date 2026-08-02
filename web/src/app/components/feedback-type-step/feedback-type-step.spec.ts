import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FeedbackTypeStep } from './feedback-type-step'

describe('FeedbackTypeStep', () => {
  let component: FeedbackTypeStep
  let fixture: ComponentFixture<FeedbackTypeStep>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackTypeStep]
    }).compileComponents()

    fixture = TestBed.createComponent(FeedbackTypeStep)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
