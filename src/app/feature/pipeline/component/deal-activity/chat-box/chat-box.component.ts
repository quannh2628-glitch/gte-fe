import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { PipelineService } from '@service/pipeline.service';
import { ToastService } from '@service/toast.service';
import { Popover } from 'primeng/popover';
import { ActivityMessageModel } from '../../../model/activity-message.model';

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrl: './chat-box.component.scss',
})
export class ChatBoxComponent implements OnChanges, AfterViewInit {
  @Input() parent!: ActivityMessageModel;
  @Input() message!: ActivityMessageModel;
  @Input() tagableUser: OptionModel[] = [];
  @Output() reload = new EventEmitter();
  @ViewChild('chatInput') chatInputRef!: ElementRef;
  @ViewChild('op') op?: Popover;
  mentionQuery = '';
  filteredUsers: OptionModel[] = [];
  mentionRange!: Range;
  isContentUpdating = false;

  constructor(
    private pipelineService: PipelineService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
    private confirmService: ConfirmDialogService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { message } = changes;
    if (message && message.currentValue && this.chatInputRef) {
      this.chatInputRef.nativeElement.innerHTML = message;
    }
  }

  ngAfterViewInit(): void {
    if (this.chatInputRef && this.message) {
      this.chatInputRef.nativeElement.innerHTML = this.message.content;
    }
  }

  onKeyDown(event: KeyboardEvent) {
    const text = this.getTextBeforeCursor();
    if (!text) {
      this.chatInputRef.nativeElement.innerHTML = '';
      return;
    }
    const mentionMatch = text.match(/@(\w*)$/);
    if (mentionMatch) {
      this.mentionQuery = mentionMatch[1];
      this.filteredUsers = this.tagableUser.filter((user) => user.label.toLowerCase().includes(this.mentionQuery.toLowerCase()));
      this.op?.show(null, this.chatInputRef.nativeElement);
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        this.mentionRange = selection.getRangeAt(0).cloneRange();
      }
    } else {
      this.op?.hide();
    }
    this.isContentUpdating = this.message ? this.message.content !== this.chatInputRef.nativeElement.innerHTML : true;
    this.cdr.detectChanges();
  }

  onSelectStaff(user: OptionModel, chatInput: HTMLDivElement) {
    if (this.mentionRange) {
      const range = this.mentionRange;

      // Di chuyển bắt đầu Range về trước @mentionQuery
      range.setStart(range.endContainer, range.endOffset - this.mentionQuery.length - 1);
      range.deleteContents();

      // Tạo span mention
      const mentionSpan = document.createElement('span');
      mentionSpan.textContent = `@${user.label}`;
      mentionSpan.className = 'mention';

      // Chèn span vào vị trí con trỏ
      range.insertNode(mentionSpan);

      // Tạo text node trắng sau span
      const spaceNode = document.createTextNode('\u00A0'); // Non-breaking space để tránh collapse
      mentionSpan.parentNode!.insertBefore(spaceNode, mentionSpan.nextSibling);

      // Cập nhật vị trí con trỏ về sau spaceNode
      range.setStartAfter(spaceNode);
      range.setEndAfter(spaceNode);

      const selection = window.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);

      this.op?.hide();
      this.mentionQuery = '';
    }
  }

  private getTextBeforeCursor(): string {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return '';

    const range = selection.getRangeAt(0);
    const preRange = range.cloneRange();
    preRange.selectNodeContents(this.chatInputRef.nativeElement);
    preRange.setEnd(range.endContainer, range.endOffset);
    return preRange.toString();
  }

  onSaveChat() {
    if (this.message) {
      this.pipelineService
        .updateActivity(this.message.id, {
          content: this.chatInputRef.nativeElement.innerHTML,
        })
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Activity is updated!');
            this.message.content = this.chatInputRef.nativeElement.innerHTML;
            this.isContentUpdating = false;
            return;
          }
          this.toastService.responseError(res);
        });
      return;
    }
    this.pipelineService
      .saveActivity({
        content: this.chatInputRef.nativeElement.innerHTML,
        dealId: this.parent.dealId,
        parentId: this.parent.id,
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Activity is added!');
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
  }

  onRemoveChat() {
    this.confirmService.confirmDelete()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        if (!this.message?.id) {
          this.chatInputRef.nativeElement.innerHTML = '';
          return;
        }
        this.pipelineService.deleteActivity(this.message?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Chat is deleted!');
            this.reload.emit();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }
}
