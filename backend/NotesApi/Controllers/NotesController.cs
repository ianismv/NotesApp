using Microsoft.AspNetCore.Mvc;
using NotesApi.DTOs;
using NotesApi.Models;
using NotesApi.Services;

[ApiController]
   [Route("api/[controller]")]
   public class NotesController : ControllerBase
   {
       private readonly INotesService _notesService;
       
       public NotesController(INotesService notesService)
       {
           _notesService = notesService;
       }
       
       [HttpGet]
       public async Task<ActionResult<List<Note>>> GetNotes(
           [FromQuery] bool? archived,
           [FromQuery] string? categoryId)
       {
           var notes = await _notesService.GetNotesAsync(archived, categoryId);
           return Ok(notes);
       }
       
       [HttpGet("{id}")]
       public async Task<ActionResult<Note>> GetNote(string id)
       {
           var note = await _notesService.GetNoteByIdAsync(id);
           if (note == null) return NotFound();
           return Ok(note);
       }
       
       [HttpPost]
       public async Task<ActionResult<Note>> CreateNote([FromBody] CreateNoteDto dto)
       {
           var note = await _notesService.CreateNoteAsync(dto);
           return CreatedAtAction(nameof(GetNote), new { id = note.Id }, note);
       }
       
       [HttpPut("{id}")]
       public async Task<IActionResult> UpdateNote(string id, [FromBody] UpdateNoteDto dto)
       {
           var success = await _notesService.UpdateNoteAsync(id, dto);
           if (!success) return NotFound();
           return NoContent();
       }
       
       [HttpDelete("{id}")]
       public async Task<IActionResult> DeleteNote(string id)
       {
           var success = await _notesService.DeleteNoteAsync(id);
           if (!success) return NotFound();
           return NoContent();
       }
       
       [HttpPatch("{id}/archive")]
       public async Task<IActionResult> ToggleArchive(string id)
       {
           var success = await _notesService.ToggleArchiveAsync(id);
           if (!success) return NotFound();
           return NoContent();
       }

    [HttpPost("{id}/categories")]
    public async Task<IActionResult> AddCategory(string id, [FromBody] CreateCategoryDto dto)
    {
        var category = new Category
        {
            Name = dto.Name,
            Description = dto.Description,
            IsActive = dto.IsActive
        };

        var success = await _notesService.AddCategoryAsync(id, category);
        if (!success) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}/categories/{categoryId}")]
       public async Task<IActionResult> RemoveCategory(string id, string categoryId)
       {
           var success = await _notesService.RemoveCategoryAsync(id, categoryId);
           if (!success) return NotFound();
           return NoContent();
       }
   }