import { Component, EventEmitter, Output } from '@angular/core'
import { FeedbackTypeStep } from '../feedback-type-step/feedback-type-step'
import { FeedbackType } from '../../@types/feedback-type'
import { FeedbackContentStep } from '../feedback-content-step/feedback-content-step'
import { FeedbackSuccessStep } from '../feedback-success-step/feedback-success-step'

@Component({
  selector: 'app-widget-form',
  imports: [FeedbackTypeStep, FeedbackContentStep, FeedbackSuccessStep],
  templateUrl: './widget-form.html'
})
export class WidgetForm {
  @Output() closeWidget = new EventEmitter<void>()
  feedbackTypes: Record<string, FeedbackType> = {
    BUG: {
      title: 'Problem',
      image: {
        source: 'bug.svg',
        alt: 'Bug image'
      }
    },
    IDEA: {
      title: 'Idea',
      image: {
        source: 'idea.svg',
        alt: 'Lamp image'
      }
    },
    OTHER: {
      title: 'Other',
      image: {
        source: 'thought.svg',
        alt: 'Thought bubble image'
      }
    }
  }
  feedbackType: FeedbackType | null = null
  feedbackSent: boolean = false

  handleCloseWidget(): void {
    this.closeWidget.emit()
  }

  handleRestartFeedback(): void {
    this.feedbackSent = false
    this.feedbackType = null
  }

  onFeedbackSent(): void {
    this.feedbackSent = true
  }

  resetFeedbackType(): void {
    this.feedbackType = null
  }

  setFeedbackType(value: FeedbackType): void {
    this.feedbackType = value
  }
}
