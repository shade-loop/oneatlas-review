/** Shape of a single entity definition stored in project metadata. */
export interface EntityDefinition {
    name: string;
    fields: EntityField[];
    displayName?: string;
    description?: string;
}
export interface EntityField {
    name: string;
    type: string;
    required: boolean;
    unique?: boolean;
    defaultValue?: string;
    relation?: {
        entity: string;
        field: string;
    };
}
export declare class EntityRepository {
    /** List all entity definitions for a project. */
    findByProjectId(projectId: string, orgId: string): Promise<EntityDefinition[]>;
    /** Find a single entity definition by name. */
    findByName(projectId: string, orgId: string, entityName: string): Promise<EntityDefinition | null>;
    /** Add or replace an entity definition in the project metadata. */
    upsert(projectId: string, orgId: string, entity: EntityDefinition): Promise<EntityDefinition>;
    /** Remove an entity definition by name. */
    deleteByName(projectId: string, orgId: string, entityName: string): Promise<void>;
    /** Replace all entity definitions for a project at once. */
    replaceAll(projectId: string, orgId: string, entities: EntityDefinition[]): Promise<EntityDefinition[]>;
}
//# sourceMappingURL=entity.repository.d.ts.map