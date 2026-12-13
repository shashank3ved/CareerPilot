
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Jobs;
using CareerPilot.API.DTOs.Common;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Services;

public class JobService : IJobService
{
    private readonly ApplicationDbContext _context;

    public JobService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<PaginatedResponseDto<JobResponseDto>> GetAllJobsAsync(
        string? search,
        string? skill,
        string? employmentType,
        string? location,
        int page,
        int pageSize)
    {
        page = Math.Max(page, 1);
        pageSize = Math.Clamp(pageSize, 1, 50);

        var query = _context.Jobs
            .AsNoTracking()
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var searchTerm = search.Trim();

            query = query.Where(job =>
                job.Title.Contains(searchTerm) ||
                job.CompanyName.Contains(searchTerm));
        }

        if (!string.IsNullOrWhiteSpace(skill))
        {
            var skillTerm = skill.Trim();

            query = query.Where(job =>
                job.JobSkills.Any(js =>
                    js.Skill.Name.Contains(skillTerm)));
        }

        if (!string.IsNullOrWhiteSpace(employmentType))
        {
            var type = employmentType.Trim();

            query = query.Where(job =>
                job.EmploymentType == type);
        }

        if (!string.IsNullOrWhiteSpace(location))
        {
            var locationTerm = location.Trim();

            query = query.Where(job =>
                job.Location.Contains(locationTerm));
        }

        var totalCount = await query.CountAsync();

        var jobs = await query
            .OrderBy(job => job.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(job => new JobResponseDto
            {
                Id = job.Id,
                Title = job.Title,
                CompanyName = job.CompanyName,
                Description = job.Description,
                EmploymentType = job.EmploymentType,
                Location = job.Location,
                RequiredSkills = job.JobSkills
                    .Select(js => js.Skill.Name)
                    .ToList()
            })
            .ToListAsync();

        return new PaginatedResponseDto<JobResponseDto>
        {
            Items = jobs,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize
        };
    }

    public async Task<JobResponseDto?> GetJobByIdAsync(int jobId)
    {
        return await _context.Jobs
            .AsNoTracking()
            .Where(job => job.Id == jobId)
            .Select(job => new JobResponseDto
            {
                Id = job.Id,
                Title = job.Title,
                CompanyName = job.CompanyName,
                Description = job.Description,
                EmploymentType = job.EmploymentType,
                Location = job.Location,
                RequiredSkills = job.JobSkills
                    .Select(js => js.Skill.Name)
                    .ToList()
            })
            .FirstOrDefaultAsync();
    }
}
