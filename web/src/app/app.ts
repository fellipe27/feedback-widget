import { Component, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Widget } from './components/widget/widget'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Widget],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('web')
  isWidgetOpen: boolean = false

  handleChangeWidgetOpenState(): void {
    this.isWidgetOpen = !this.isWidgetOpen
  }

  handleCloseWidget(event: MouseEvent): void {
    if (event.target == event.currentTarget) {
      this.isWidgetOpen = false
    }
  }
}
