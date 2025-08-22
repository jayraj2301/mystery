'use client'

import { ApiResponse } from "@/types/ApiResponse";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { Message } from "@/types/Message";

type MessageCardProps = {
    message: Message
    onMessageDelete: (msgId: string) => void
}

export function MessageCard({message, onMessageDelete}:MessageCardProps) {

    const handleDeleteConfirm = async () => {
        try {
            const response = await axios.delete<ApiResponse>(`/api/delete-message/${message.id}`);
            toast.success(response.data.message);
            onMessageDelete(message.id);
        } catch (err) {
            const axiosError = err as AxiosError<ApiResponse>;
            toast.error(axiosError.response?.data.message ?? 'Failed to delete message');
        }
    }

  return (
    <Card>
        <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>{message.content}</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant='destructive'>
                <X className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Are you absolutely sure?</DialogTitle>
                <DialogDescription>
                  This action cannot be undone. This will permanently delete
                  this message.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose>
                  Cancel
                </DialogClose>
                <DialogFooter onClick={handleDeleteConfirm}>
                  Continue
                </DialogFooter>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        {/* TODO */}
        {/* <div className="text-sm">
          {dayjs(message.createdAt).format('MMM D, YYYY h:mm A')}
        </div> */}
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  );
    
}