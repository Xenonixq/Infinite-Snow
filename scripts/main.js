function applyInfiniteSnow(){
    if(Vars.state.isGame() && Vars.state.isCampaign() && Vars.state.getPlanet() == Planets.serpulo){
        // Очищаем всю остальную погоду (дождь, бури и т.д.), чтобы был ТОЛЬКО снег
        Vars.state.rules.weather.clear();

        // Создаём запись бесконечного снегопада
        let entry = new Packages.mindustry.type.Weather.WeatherEntry(Weathers.snow);
        entry.always = true;
        entry.intensity = 1.0;
        Vars.state.rules.weather.add(entry);

        // Принудительно запускаем снег прямо сейчас, если он ещё не идёт
        if(!Groups.weather.contains(w => w.weather == Weathers.snow)){
            Weathers.snow.create(1.0);
        }
    }
}

// Срабатывает при загрузке сохранения сектора
Events.on(WorldLoadEndEvent, e => {
    Core.app.post(() => applyInfiniteSnow());
});

// Срабатывает при первой высадке на новый сектор
Events.on(SectorLaunchEvent, e => {
    Core.app.post(() => applyInfiniteSnow());
});