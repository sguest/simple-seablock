// Tree growth time reduced to 5 minutes. Any pre-existing trees remember when they were going to grow
// Any trees that were more than 5 minutes out would show 0% growth until they passed 5 minutes left
// Therefore cap the remaining growth time on 
const maxGrownTick = game.tick + prototypes.entity['tree-plant'].growth_ticks;
for(const [_, entity] of pairs(game.surfaces.get('nauvis').find_entities_filtered({ name: 'tree-plant'}))) {
    const tree = entity as runtime.LuaEntity;
    tree.tick_grown = math.min(tree.tick_grown, maxGrownTick);
}
