namespace CareerPilot.API.DTOs.Jobs;

public class JobResponseDto
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string CompanyName { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string EmploymentType { get; set; } = string.Empty;

    public string Location { get; set; } = string.Empty;


    public List<string> RequiredSkills { get; set; } = [];
}