import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common'; // Needed for ngIf, ngFor directives
import { Observable, Subject, BehaviorSubject, ReplaySubject, Subscription } from 'rxjs';
import { take, tap } from 'rxjs/operators';

@Component({
  selector: 'app-rxjs-demo',
  standalone: true,
  imports: [CommonModule], // Import CommonModule for directives like ngIf, ngFor
  template: `
    <div class="rxjs-container">
      <h2>RxJS Observables and Subjects Demo (Angular 16 Standalone)</h2>

      <h3>1. Observable Example</h3>
      <button (click)="subscribeToObservable()">Subscribe to Observable</button>
      <p *ngIf="observableValue">Observable Value: {{ observableValue }}</p>

      <h3>2. Subject Example</h3>
      <button (click)="sendMessageToSubject('Message from Subject ' + (subjectMessages.length + 1))">Send Message to Subject</button>
      <p>Subject Values:</p>
      <ul>
        <li *ngFor="let msg of subjectMessages">{{ msg }}</li>
      </ul>

      <h3>3. BehaviorSubject Example</h3>
      <button (click)="updateBehaviorSubject('New Behavior Value ' + (behaviorSubjectMessages.length + 1))">
        Update BehaviorSubject
      </button>
      <p>BehaviorSubject Values:</p>
      <ul>
        <li *ngFor="let msg of behaviorSubjectMessages">{{ msg }}</li>
      </ul>

      <h3>4. ReplaySubject Example</h3>
      <button (click)="addValueToReplaySubject('Replay Value ' + (replaySubjectMessages.length + 1))">
        Add Value to ReplaySubject
      </button>
      <button (click)="subscribeToReplaySubject()">Subscribe to ReplaySubject (new subscriber)</button>
      <p>ReplaySubject Values:</p>
      <ul>
        <li *ngFor="let msg of replaySubjectMessages">{{ msg }}</li>
      </ul>

      <button (click)="unsubscribeAll()">Unsubscribe All</button>
    </div>
  `,
  styles: [`
    .rxjs-container {
      padding: 20px;
      border: 1px solid #ccc;
      margin: 20px;
      border-radius: 8px;
      font-family: Arial, sans-serif;
    }
    h2, h3 {
      color: #2c3e50;
    }
    button {
      margin-right: 10px;
      padding: 8px 12px;
      cursor: pointer;
      border: none;
      background-color: #3498db;
      color: white;
      border-radius: 4px;
      transition: background-color 0.2s ease;
    }
    button:hover {
      background-color: #2980b9;
    }
    ul {
      list-style-type: none;
      padding: 0;
    }
    li {
      background-color: #ecf0f1;
      margin-bottom: 5px;
      padding: 5px 10px;
      border-left: 3px solid #3498db;
      border-radius: 4px;
    }
    p {
      margin-top: 10px;
      font-style: italic;
      color: #555;
    }
  `]
})
export class RxjsDemoComponent implements OnInit, OnDestroy {

  // --- 1. Observable Example ---
  observableValue: string | null = null;
  private myObservable$: Observable<string>;
  private observableSubscription: Subscription | undefined;

  // --- 2. Subject Example ---
  private mySubject$: Subject<string> = new Subject<string>();
  subjectMessages: string[] = [];
  private subjectSubscription: Subscription | undefined;

  // --- 3. BehaviorSubject Example ---
  private myBehaviorSubject$: BehaviorSubject<string> = new BehaviorSubject<string>('Initial Behavior Value');
  behaviorSubjectMessages: string[] = [];
  private behaviorSubjectSubscription: Subscription | undefined;

  // --- 4. ReplaySubject Example ---
  private myReplaySubject$: ReplaySubject<string> = new ReplaySubject<string>(2); // Replay last 2 values
  replaySubjectMessages: string[] = [];
  private replaySubjectSubscription1: Subscription | undefined;
  private replaySubjectSubscription2: Subscription | undefined;

  constructor() {
    // Initialize the Observable
    this.myObservable$ = new Observable<string>(observer => {
      console.log('Observable created! (Execution starts on subscription)');
      setTimeout(() => {
        observer.next('Data from Observable after 1 second');
      }, 1000);
      setTimeout(() => {
        observer.next('More data from Observable after 2 seconds');
        observer.complete(); // Signal that the Observable is done
      }, 2000);
      // Example of error: observer.error('Something went wrong!');
    });
  }

  ngOnInit(): void {
    // Initial subscriptions for Subjects (to start receiving data)
    this.subjectSubscription = this.mySubject$.subscribe(message => {
      this.subjectMessages.push(message);
      console.log('Subject received:', message);
    });

    this.behaviorSubjectSubscription = this.myBehaviorSubject$.subscribe(message => {
      this.behaviorSubjectMessages.push(message);
      console.log('BehaviorSubject received:', message);
    });

    // Add some initial values to ReplaySubject BEFORE the first subscription
    // to demonstrate its replay capability for the FIRST subscriber.
    this.myReplaySubject$.next('Replay Initial Value 1');
    this.myReplaySubject$.next('Replay Initial Value 2');
    this.myReplaySubject$.next('Replay Initial Value 3 (This one will be in the buffer)');
    this.myReplaySubject$.next('Replay Initial Value 4 (This one will also be in the buffer)');

    // First subscription to ReplaySubject (will receive the last 2 initial values)
    this.replaySubjectSubscription1 = this.myReplaySubject$.subscribe(message => {
      this.replaySubjectMessages.push(message);
      console.log('ReplaySubject (Sub 1) received:', message);
    });
  }

  // --- Observable Methods ---
  subscribeToObservable(): void {
    console.log('Subscribing to Observable...');
    // A new subscription means a new Observable execution
    this.observableSubscription = this.myObservable$.subscribe({
      next: (data) => {
        console.log('Observable data received:', data);
        this.observableValue = data;
      },
      error: (error) => console.error('Observable error:', error),
      complete: () => console.log('Observable completed!')
    });
  }

  // --- Subject Methods ---
  sendMessageToSubject(message: string): void {
    this.mySubject$.next(message);
  }

  // --- BehaviorSubject Methods ---
  updateBehaviorSubject(value: string): void {
    this.myBehaviorSubject$.next(value);
  }

  // --- ReplaySubject Methods ---
  addValueToReplaySubject(value: string): void {
    this.myReplaySubject$.next(value);
  }

  subscribeToReplaySubject(): void {
    console.log('New subscriber for ReplaySubject...');
    // This new subscription will immediately receive the last 2 values
    this.replaySubjectSubscription2 = this.myReplaySubject$.subscribe(message => {
      this.replaySubjectMessages.push(`(New Sub) ${message}`); // Differentiate new subscriber messages
      console.log('ReplaySubject (Sub 2) received:', message);
    });
  }

  // --- Unsubscription ---
  unsubscribeAll(): void {
    if (this.observableSubscription) {
      this.observableSubscription.unsubscribe();
      console.log('Observable subscription unsubscribed.');
      this.observableValue = null;
    }
    if (this.subjectSubscription) {
      this.subjectSubscription.unsubscribe();
      console.log('Subject subscription unsubscribed.');
      this.subjectMessages = [];
    }
    if (this.behaviorSubjectSubscription) {
      this.behaviorSubjectSubscription.unsubscribe();
      console.log('BehaviorSubject subscription unsubscribed.');
      this.behaviorSubjectMessages = [];
    }
    if (this.replaySubjectSubscription1) {
      this.replaySubjectSubscription1.unsubscribe();
      console.log('ReplaySubject (Sub 1) subscription unsubscribed.');
      this.replaySubjectMessages = []; // Clear for next run
    }
    if (this.replaySubjectSubscription2) {
      this.replaySubjectSubscription2.unsubscribe();
      console.log('ReplaySubject (Sub 2) subscription unsubscribed.');
    }
  }

  ngOnDestroy(): void {
    // Crucial to unsubscribe from all subscriptions to prevent memory leaks.
    this.unsubscribeAll();
  }
}