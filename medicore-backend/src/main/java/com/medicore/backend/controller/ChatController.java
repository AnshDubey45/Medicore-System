package com.medicore.backend.controller;

import com.medicore.backend.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = {"http://localhost:5173"})
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping
    public Map<String, String> chatWithAi(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");
        String aiReply = chatService.generateAiResponse(userMessage);
        return Collections.singletonMap("reply", aiReply);
    }
}