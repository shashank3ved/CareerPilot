
using CareerPilot.API.DTOs.Dashboard;

namespace CareerPilot.API.Interfaces;

public interface IDashboardService
{
    Task<DashboardDataDto> GetDashboardAsync(int userId);

    Task<List<DashboardActivityDto>> GetRecentActivityAsync(int userId);

    Task<List<DashboardProgressPointDto>> GetProgressHistoryAsync(int userId);
}
