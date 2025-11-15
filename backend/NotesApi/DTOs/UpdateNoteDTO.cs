using NotesApi.Models;

public class UpdateNoteDto
   {
       public string? Title { get; set; }
       public string? Content { get; set; }
       public List<Category>? Categories { get; set; }
   }