
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Skills;
using CareerPilot.API.Helpers;
using CareerPilot.API.Interfaces;
using CareerPilot.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CareerPilot.API.Services;

public class UserSkillService : IUserSkillService
{
    private readonly ApplicationDbContext _context;

    public UserSkillService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<SkillResponseDto>> GetAllSkillsAsync()
    {
        return await _context.Skills
            .OrderBy(s => s.Name)
            .Select(s => new SkillResponseDto
            {
                Id = s.Id,
                Name = s.Name,
                Category = s.Category
            })
            .ToListAsync();
    }

    public async Task<List<UserSkillResponseDto>> GetUserSkillsAsync(int userId)
    {
        return await _context.UserSkills
            .Where(us => us.UserId == userId)
            .Include(us => us.Skill)
            .Select(us => new UserSkillResponseDto
            {
                Id = us.Id,
                SkillId = us.SkillId,
                SkillName = us.Skill.Name,
                Category = us.Skill.Category,
                ProficiencyLevel = us.ProficiencyLevel
            })
            .ToListAsync();
    }

    public async Task<UserSkillResponseDto> AddUserSkillAsync(
        int userId,
        AddUserSkillRequestDto request)
    {
        var skill = await _context.Skills
            .FirstOrDefaultAsync(s => s.Id == request.SkillId);

        if (skill == null)
            throw new UnauthorizedException("Invalid skill.");

        bool alreadyAdded = await _context.UserSkills
            .AnyAsync(us => us.UserId == userId &&
                            us.SkillId == request.SkillId);

        if (alreadyAdded)
            throw new ConflictException("Skill already added.");

        var userSkill = new UserSkill
        {
            UserId = userId,
            SkillId = request.SkillId,
            ProficiencyLevel = request.ProficiencyLevel,
            CreatedAt = DateTime.UtcNow
        };

        _context.UserSkills.Add(userSkill);
        await _context.SaveChangesAsync();

        return new UserSkillResponseDto
        {
            Id = userSkill.Id,
            SkillId = skill.Id,
            SkillName = skill.Name,
            Category = skill.Category,
            ProficiencyLevel = userSkill.ProficiencyLevel
        };
    }

    public async Task<UserSkillResponseDto> UpdateUserSkillAsync(
        int userId,
        int userSkillId,
        UpdateUserSkillRequestDto request)
    {
        var userSkill = await _context.UserSkills
            .Include(us => us.Skill)
            .FirstOrDefaultAsync(us =>
                us.Id == userSkillId && us.UserId == userId);

        if (userSkill == null)
            throw new UnauthorizedException("User skill not found.");

        userSkill.ProficiencyLevel = request.ProficiencyLevel;

        await _context.SaveChangesAsync();

        return new UserSkillResponseDto
        {
            Id = userSkill.Id,
            SkillId = userSkill.SkillId,
            SkillName = userSkill.Skill.Name,
            Category = userSkill.Skill.Category,
            ProficiencyLevel = userSkill.ProficiencyLevel
        };
    }

    public async Task DeleteUserSkillAsync(int userId, int userSkillId)
    {
        var userSkill = await _context.UserSkills
            .FirstOrDefaultAsync(us =>
                us.Id == userSkillId && us.UserId == userId);

        if (userSkill == null)
            throw new UnauthorizedException("User skill not found.");

        _context.UserSkills.Remove(userSkill);
        await _context.SaveChangesAsync();
    }
}
