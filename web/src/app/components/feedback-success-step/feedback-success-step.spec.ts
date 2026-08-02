import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FeedbackSuccessStep } from './feedback-success-step'

describe('FeedbackSuccessStep', () => {
  let component: FeedbackSuccessStep
  let fixture: ComponentFixture<FeedbackSuccessStep>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackSuccessStep]
    }).compileComponents()

    fixture = TestBed.createComponent(FeedbackSuccessStep)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
