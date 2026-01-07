import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, ViewChild, signal, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BotApi } from './services/bot-api';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time: Date;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {  

  botImage = 'assets/bot.png'

  // -------------------------
  // Signals
  // -------------------------
  title = signal('chatApp');
  isClosed = signal(false);
  isTyping = signal(false);
  unreadCount = signal(0);
  showUpload = signal(false);

  // -------------------------
  // Reactive Form Control
  // -------------------------
  inputControl = new FormControl('');

  // -------------------------
  // Local State
  // -------------------------
  messages: ChatMessage[] = [];
  isLoading = false;

  messageForm!: FormGroup;

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;


  constructor(private fb: FormBuilder,private botApi: BotApi) {
    // Auto-scroll when messages change
    effect(() => {
      this.messages.length;
      setTimeout(() => this.scrollToBottom(), 30);
    });
  }


    ngOnInit() {
    this.toggle()
    this.messageForm = this.fb.group({
      message: ['', Validators.required],
    });
  }
  // -------------------------
  // Toggle Chat Window
  // -------------------------
  toggle(): void {
    this.isClosed.set(!this.isClosed());
    if (!this.isClosed()) this.unreadCount.set(0);
  }

  // -------------------------
  // Minimize Chat
  // -------------------------
  minimize(): void {
    this.isClosed.set(true);
  }

  // -------------------------
  // Close Chat
  // -------------------------
  close(): void {
    this.isClosed.set(true);
    this.showUpload.set(false);
  }

  // -------------------------
  // Handle Message Send
  // -------------------------
  async sendMessage() {
    const text = this.messageForm.get('message')?.value?.trim() || '';
    console.log('Sending message: ', text);
    if (!text) return;

    // User message
    this.messages.push({
      sender: 'user',
      text,
      time: new Date()
    });

    this.inputControl.setValue('');
    this.isTyping.set(true);

    // Call backend RAG API
    try {

      this.messageForm.get('message')?.setValue("");
      this.botApi.getAiResponse(text).subscribe(
        (response: any) => {
          console.log("Response: ", response.response);
            this.addBotMessage(response.response || 'No response received.');
      })
    } catch {
      this.addBotMessage('⚠️ Error connecting to server.');
    }
  }

  // -------------------------
  // Add bot reply
  // -------------------------
  private addBotMessage(text: string): void {
    this.isTyping.set(false);

    this.messages.push({
      sender: 'bot',
      text,
      time: new Date()
    });

    if (this.isClosed()) {
      this.unreadCount.set(this.unreadCount() + 1);
    }
  }

  // -------------------------
  // Toggle file upload
  // -------------------------
  toggleUpload(): void {
    this.showUpload.set(!this.showUpload());
  }

  // -------------------------
  // Handle file upload
  // -------------------------
  async onFile(event: any): Promise<void> {
    const file = event.target.files[0];
    if (!file) return;

    this.addBotMessage(`📄 Uploading: ${file.name}`);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();
      this.addBotMessage(data.message || 'File uploaded successfully.');
    } catch {
      this.addBotMessage('⚠️ Upload failed.');
    }
  }

  // -------------------------
  // Auto-scroll to bottom
  // -------------------------
  private scrollToBottom(): void {
    if (!this.scrollContainer) return;
    
    try {
      const el = this.scrollContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    } catch {}
  }
}
