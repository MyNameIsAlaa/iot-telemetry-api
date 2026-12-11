import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class PaginationPipe implements PipeTransform {

  constructor(private readonly max?:number) {
    
  }

  
    transform(value: any) {
    const x = Number(value);

    if (!Number.isInteger(x) || x < 1) {
      throw new BadRequestException(
        'Value must be a positive integer'
      );
    }

    if (this.max !== undefined && x > this.max) {
      throw new BadRequestException(
        `Maximum allowed value is ${this.max}`
      );
    }

    return x;
  }

  
}
