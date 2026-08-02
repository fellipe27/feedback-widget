import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { Feedback } from '../@types/feedback'
import { environment } from '../environments/environment'

@Injectable({
    providedIn: 'root'
})
export class FeedbackService {
    private apiUrl = `${environment.apiUrl}/feedbacks`

    constructor(private http: HttpClient) {}

    submitFeedback(feedback: Feedback): Observable<any> {
        return this.http.post(this.apiUrl, feedback)
    }
}
