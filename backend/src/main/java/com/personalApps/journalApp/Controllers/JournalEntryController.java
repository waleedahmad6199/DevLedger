package com.personalApps.journalApp.Controllers;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.personalApps.journalApp.entity.JournalEntry;

@RestController
@RequestMapping("/api")
public class JournalEntryController {

	private Map<Long, JournalEntry> entries = new HashMap<>();
	
	@GetMapping("/journal-entries")
	public List<JournalEntry> getAllEntries() {
			return new ArrayList<>(entries.values());
	}
	
	
	@GetMapping("id/{journalId}")
	public JournalEntry getEntryById(@PathVariable Long journalId) {
			return entries.get(journalId);
	}
	
	@PostMapping("/journal-entries")
	public boolean createEntry(@RequestBody JournalEntry entry) {
		 entries.put(entry.getId(), entry);
		 return true;
	}
	
	@DeleteMapping("id/{journalId}")
	public boolean deleteEntry(@RequestBody JournalEntry entry) {
		return entries.remove(entry.getId(), entry);
	}
}
