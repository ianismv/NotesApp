using NotesApi.Models;

public class CreateNoteDto
{
    public required string Title { get; set; }
    public required string Content { get; set; }
    public List<string>? Categories { get; set; }
}