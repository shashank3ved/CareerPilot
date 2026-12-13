
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Profile;
using CareerPilot.API.Helpers;
using CareerPilot.API.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CareerPilot.API.Services;

public class ProfileService : IProfileService
{
    private readonly ApplicationDbContext _context;

    public ProfileService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<ProfileResponseDto> GetProfileAsync(int userId)
    {
        var user = await _context.AppUsers
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null)
            throw new UnauthorizedException("User not found.");

        return new ProfileResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            CollegeName = user.CollegeName,
            GraduationYear = user.GraduationYear,
            Bio = user.Bio
        };
    }

    public async Task<ProfileResponseDto> UpdateProfileAsync(
        int userId,
        UpdateProfileRequestDto request)
    {
        var user = await _context.AppUsers
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null)
            throw new UnauthorizedException("User not found.");

        user.FullName = request.FullName.Trim();
        user.CollegeName = request.CollegeName?.Trim();
        user.GraduationYear = request.GraduationYear;
        user.Bio = request.Bio?.Trim();

        await _context.SaveChangesAsync();

        return new ProfileResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            CollegeName = user.CollegeName,
            GraduationYear = user.GraduationYear,
            Bio = user.Bio
        };
    }
}
