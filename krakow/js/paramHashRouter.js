// роутер преподавателя: следит за частью адреса после #
export default class ParamHashRouter {
  // routes — список трасс, inithash — стартовая трасса
  constructor(routes,inithash) {
    this.routes = routes;

    // при каждой смене # вызывается doRouting
    window.addEventListener("hashchange", event => this.doRouting(event));

    window.location.hash=inithash;
    this.doRouting(inithash);
  }

  // выбирает трассу по адресу
  doRouting() {
    let hash = window.location.hash;
    if (hash) {
      hash = hash[0] === '#' ? hash.substr(1) : hash;
      // #article/5/0/20 → ['article','5','0','20']
      let hashParts =  hash.split("/");
      // ищем трассу с таким hash
      const matchingRoute = this.routes.find(route => route.hash === hashParts[0]);

      if (matchingRoute) {
        // убираем имя трассы, остаются параметры
        hashParts.shift();
        // вызываем функцию трассы: (id элемента, параметры...)
        matchingRoute.getTemplate(matchingRoute.target,...hashParts);
      }

    }
  }

}
