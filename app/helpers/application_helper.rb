module ApplicationHelper
  def current_season(date = Date.current)
    case date.month
    when 12, 1, 2 then "winter"
    when 3, 4, 5  then "spring"
    when 6, 7, 8  then "summer"
    else               "autumn"
    end
  end
end
