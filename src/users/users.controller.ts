import {
  Controller,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Param,
  Query,
  Body,
  Req,
  Ip,
  Headers,
} from '@nestjs/common';
import type { Request } from 'express';

@Controller('users')
export class UsersController {

    // @Get('/{:id}/')
    // public getUsers(@Param() params:any , @Query() query:any) {
    //   console.log(params);
    //   console.log(query);
    //   return 'You send get request to users endpoint';
    // }


   @Get('/{:id}/{:optional}/')
   public getUsers(@Param('id') id: any, @Query('limit') limit: any) {
     console.log(id);
     console.log(limit);
     return 'You send get request to users endpoint';
  }

  //   @Post()
  //   public createUsers(@Body() request:any) {
  //     console.log(request);
  //     return 'You send post request to users endpoint';
  //   }

  @Post()
  public createUsers(@Req() request: Request,@Headers() headers: any,@Ip() ip: string) {
    console.log(request);
    console.log(headers);
    console.log(ip);
    return 'You send post request to users endpoint';
  }
}
