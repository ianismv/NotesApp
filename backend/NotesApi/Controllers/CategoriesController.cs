using Microsoft.AspNetCore.Mvc;
using NotesApi.DTOs;
using NotesApi.Models;

[ApiController]
   [Route("api/[controller]")]
   public class CategoriesController : ControllerBase
   {
       private readonly ICategoriesRepository _repository;
       
       public CategoriesController(ICategoriesRepository repository)
       {
           _repository = repository;
       }
       
       [HttpGet]
       public async Task<ActionResult<List<CategoryDocument>>> GetCategories()
       {
           var categories = await _repository.GetAllAsync();
           return Ok(categories);
       }
       
       [HttpPost]
       public async Task<ActionResult<CategoryDocument>> CreateCategory(
           [FromBody] CreateCategoryDto dto)
       {
           var category = new CategoryDocument { Name = dto.Name };
           var created = await _repository.CreateAsync(category);
           return CreatedAtAction(nameof(GetCategories), new { id = created.Id }, created);
       }
       
       [HttpDelete("{id}")]
       public async Task<IActionResult> DeleteCategory(string id)
       {
           var success = await _repository.DeleteAsync(id);
           if (!success) return NotFound();
           return NoContent();
       }
   }