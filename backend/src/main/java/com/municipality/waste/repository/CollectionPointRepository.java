package com.municipality.waste.repository;

import com.municipality.waste.model.CollectionPoint;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CollectionPointRepository extends MongoRepository<CollectionPoint, String> {
}
